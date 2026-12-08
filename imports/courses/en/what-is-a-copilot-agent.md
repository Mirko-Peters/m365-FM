# SEO metadata

| Field | Value |
|---|---|
| Meta title | What Is a Copilot Agent? Agent vs Chatbot Explained (51 characters) |
| Meta description | What a Microsoft 365 Copilot agent is, how it differs from a chatbot, its building blocks, declarative vs custom engine agents and what to hand off. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/` |
| Main keyword | what is a Copilot agent |
| Search intent | Informational: "What exactly is an agent in Microsoft 365 Copilot, how is it different from normal Copilot or a chatbot, which kinds exist, and should I use one?" Audience: Copilot users, team leads and champions before they build or adopt an agent |
| Secondary keywords | Copilot agent vs chatbot, Microsoft 365 Copilot agents explained, declarative agent vs custom engine agent, Copilot agent examples, Researcher and Analyst agents, AI agent autonomy levels, ways to build a Copilot agent |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,279 (`wc -w`, H1 to end of conclusion, after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "what is a Copilot agent Microsoft 365" and "Copilot agent vs chatbot". The top results are Microsoft pages (Learn training units, the "Copilot 101" pages on microsoft.com, the agents overview for developers) and a few third-party explainers.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Agents for Microsoft 365 Copilot" overview | 1,500 | official definition, building blocks, declarative vs custom engine table | written for developers; no guidance on which tasks to hand off; no ready-made agents |
| microsoft.com "Copilot 101: AI agents" | 2,000 to 2,500 | "agents are the apps of the AI era" framing, agent types, industry examples, adoption steps | marketing tone; no direct agent vs chatbot comparison; no licensing, no limits, no Microsoft 365 specifics |
| petri.com "Introducing Copilot Agents" | 1,700 to 1,900 | clear definition, architecture, declarative vs custom engine table, FAQ | no date; contradictory licensing and privacy statements; few limits; no Researcher or Analyst |
| Microsoft Learn training unit "What are AI agents?" | short | entry-level framing | body is thin; no decision help |

**Gaps this article fills:** a plain agent vs chatbot comparison with an example; the three questions every agent answers (knows, thinks, does) mapped to Microsoft's components; a four-level autonomy ladder for planning; the ready-made agents and what each license gives you as of December 2026; a short map of the build paths without turning into a build tutorial (unit 12 does that); a hand-off checklist for deciding which tasks fit an agent; and flags for outdated statements in the unit videos (Azure AI Foundry name, "every agent has its own identity").

---

# What Is a Copilot Agent? How Agents Differ From a Chatbot

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Copilot agent is a specialized assistant that extends Microsoft 365 Copilot for one job. It combines instructions, knowledge sources and, optionally, actions such as sending an email or updating a record [1]. A chatbot answers your question. An agent works toward a goal and can do part of the work itself, which is also where the risk sits. Most agents you will meet in Microsoft 365 are declarative agents that run on Copilot's own model and inherit its security and compliance [1].

> **Key takeaways**
> - Microsoft's definition: agents "extend the functionality of Copilot by acting as specialized AI assistants tailored to specific domains" and "can retrieve information, summarize data, or even take actions" [1].
> - Every agent answers three questions: what does it know, how does it decide, and what can it do. You control the first and the third [1].
> - Declarative agents use Copilot's orchestrator and models and inherit Microsoft 365 compliance. Custom engine agents bring their own engine and their own compliance work [1].
> - Agents range "from simple prompt-and-response interactions to fully autonomous task execution" [2]. Most useful work today sits in the middle, with a person approving the result.
> - You already have agents: Researcher, Analyst and Visual Creator appear in the Copilot navigation, and coaching agents can be added from All agents [3].
> - Hand off work that is repeatable, checkable and has clear sources. Keep judgment, commitments and anything you cannot undo.

> **About this unit:** This is unit 11 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains what an agent is, which types exist and what your license includes. The previous unit, [business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/), covers what Copilot can see. The next unit shows you how to [build your first agent](https://www.m365.fm/learn/course/copilot-productivity-professional/build-your-first-copilot-agent/) in Agent Builder.

## Why the word "agent" confuses people

"Agent" has become a label for almost anything with AI in it. Vendors call a FAQ bot an agent. They also call a system that books travel on its own an agent. Both cannot mean the same thing.

The two videos of this unit start from that confusion. The first explains that an agent reasons about a goal, plans steps and acts through tools, while a chatbot only answers. It then introduces the Microsoft Agent Framework, a developer toolkit. The second video compares a chatbot to a receptionist who answers one question, and an agent to a personal assistant who takes the initiative. It then names three ways to build agents in the Microsoft world.

Both pictures are useful. For daily work in Microsoft 365, though, you need a narrower anchor. Microsoft's own definition is a good one:

> "Agents extend the functionality of Copilot by acting as specialized AI assistants tailored to specific domains. These agents apply organizational knowledge and automation to streamline business processes, enhance decision making, and improve efficiency. Agents can retrieve information, summarize data, or even take actions like sending emails or updating records." [1]

Three words in that definition matter. **Specialized**: an agent does one job, not everything. **Organizational knowledge**: it works from your content, not only the public web. **Actions**: it can change something outside the chat window.

## Copilot agent vs chatbot: the real difference

A chatbot talks. An agent acts. That one difference changes how much trust you need.

Take an expense report, the example from the course video on agents. Ask normal Copilot how to file an expense report and it explains the steps. That helps, but the work stays with you. An agent built for expenses could open the form, copy the numbers from your receipt, fill everything in and hand it to you for approval.

| | Chatbot or plain Copilot chat | Copilot agent |
|---|---|---|
| Purpose | Answer a question | Complete a defined job |
| Scope | Anything you ask | One domain, set by its instructions [1] |
| Knowledge | What you paste or what Copilot finds | Sources the builder connected on purpose [1] |
| Output | Text in the chat | Text, files, or an action in another system [1] |
| Start | You type a prompt | Usually you type; some agents start from a trigger or schedule [1] |
| Cost of a mistake | A wrong answer you can ignore | A wrong action that already happened |

The last row is the important one. A wrong chatbot answer costs you a few minutes. A wrong agent action changes something real: an email that went out, a record that was updated. This is not a reason to avoid agents. It is a reason to know exactly what you hand over and where you keep a check.

There is a second, quieter difference. A good agent is narrow on purpose. An HR policy agent that refuses to answer questions about the sales forecast is working correctly. People sometimes read that as a weakness. It is the point.

## What a Copilot agent is made of

Microsoft describes two core components you shape as a builder [1]:

- **Knowledge:** "specialized instructions and data sources" that tailor the agent's answers.
- **Actions:** "actions, triggers, and workflows that automate business processes."

Below those sit three layers you do not build yourself in a declarative agent [1]:

- The **orchestrator**, "the central engine that manages how the agent interacts with knowledge, skills, and autonomy."
- The **foundation models**, which "power the agent's reasoning, language understanding, and response generation."
- The **user experience layer**, which brings the agent into Microsoft 365 apps or other platforms.

In plain terms, every agent answers three questions:

| Question | Component | Who controls it | Example: HR policy agent |
|---|---|---|---|
| What does it know? | Instructions and knowledge sources | You | The HR policy site, the travel policy PDF, the rule "never guess numbers" |
| How does it decide? | Orchestrator and model | Microsoft, for declarative agents [1] | Picks the right policy page for the question |
| What can it do? | Actions, triggers, workflows | You, within your tool's limits | Read only in version 1 |

### Instructions: the job description

Instructions tell the agent who it is, what it helps with and what to do when it is unsure. They work like a job description for a new colleague. Vague instructions produce vague answers. "Help with HR questions" makes the agent guess its role. "Answer questions about parental leave from the official policy and say so when the policy does not cover a case" makes it behave like a careful colleague. Only the wording changed.

### Knowledge: what is true

Knowledge sources are the material the agent may read. Instructions say who the agent is. Knowledge says what is true. In practice, knowledge causes more trouble than anything else. An agent grounded on an outdated or overshared site gives outdated or overshared answers, and it sounds just as sure as when it is right. Agents also respect permissions: if a user cannot open a source, the agent does not use that content in its answer for that user [9]. Sharing an agent does not share its files.

### Actions and triggers: what it can do

Actions are what separate an agent from a smart search box. An action is anything the agent may do outside the chat: send an email, create a task, update a record, call another system. Triggers decide when the agent starts. Most agents start when someone types. Some start on a schedule or when an event happens, such as a new order arriving. Microsoft lists "autonomy and proactive agentic support to programmatically initiate workflows and actions" as one of the capabilities agents can have [1].

Not every tool can add actions. Agent Builder, the no-code tool in the Copilot app, "doesn't support authoring actions that integrate external services" [6]. That is a limit, and for a first agent it is also a safety feature.

## Two kinds of agents: declarative and custom engine

Microsoft separates two architectures. The difference decides who carries the risk [1].

| | Declarative agent | Custom engine agent |
|---|---|---|
| Use case | "Focused scenarios" in Microsoft 365 Copilot | "Complex workflows or advanced integrations" |
| Model and orchestration | "Limited to Copilot's orchestrator and models" | "Fully customizable, including choice of AI models and orchestration" |
| Proactive interactions | "Not supported; rely on user-initiated interactions" | Can "trigger actions automatically, even without direct user input" |
| Channels | Microsoft 365 apps | Microsoft 365 and external apps |
| Hosting | Hosted in Microsoft 365 | In Microsoft 365 with Copilot Studio, or externally, for example on Azure |
| Compliance and security | "Inherits Microsoft 365 compliance, RAI, and security standards" | "Must ensure your own compliance, RAI practices, and security measures" |
| Typical tools | Agent Builder, Copilot Studio, Work IQ Dev Tools | Copilot Studio, Visual Studio or VS Code with the Agents Toolkit and SDKs |

All quotes in the table are from Microsoft's agents overview, last updated November 16, 2026 [1].

What this means for you: **start with a declarative agent** unless you have a clear reason not to. It waits for a person to ask, it uses the Copilot you already have, and it inherits the security and compliance setup your organization already runs. A custom engine agent can act on its own and talk to customers outside Microsoft 365. That flexibility is real, and so is the work of securing it.

### Flag on the unit videos: "every agent has its own identity"

The second video of this unit says an agent has its own identity in Microsoft Entra ID, with its own mailbox, OneDrive and Teams account, and works autonomously. That describes an optional setup, not agents in general. Microsoft Entra can give an agent its own user account, with a mailbox and Teams presence, but only "when the agent needs its own user identity to access a resource" [10]. A declarative agent you build in Agent Builder has no account of its own. It runs on behalf of the person who uses it and sees only what that person can open [1][9]. Keep the two apart when you explain agents to colleagues, because the risk profile is very different.

## The autonomy ladder: how much an agent does on its own

Microsoft's application card for Copilot describes agents as able to "assist or act independently on behalf of individuals or teams", "ranging from simple prompt-and-response interactions to fully autonomous task execution" [2]. For planning, a four-step ladder is more useful than the single word "agent":

| Level | What the agent does | Example | Human role |
|---|---|---|---|
| 1. Retrieve | Answers from defined sources | Policy Q&A agent on a SharePoint site | Reads and checks the answer |
| 2. Draft | Prepares content or a decision | Status report draft, email reply draft | Edits and sends |
| 3. Act with approval | Prepares an action and waits | Proposes a meeting invite and asks before sending | Approves each action |
| 4. Act alone | Runs toward a goal without being prompted each time | Order agent that starts when an order arrives | Sets goals, reviews logs |

The ladder is our planning tool, not a Microsoft category. It helps you ask the right question: not "should we use agents?" but "how far up should this agent go?"

Most useful work today sits at levels 1 to 3. Microsoft's own guidance asks users to "exercise caution when designing and/or deploying agentic AI systems in sensitive domains where agent actions are irreversible or highly consequential" [2]. It also warns about overreliance, which happens "mainly because mistakes in AI outputs may be hard to detect" [2]. The higher an agent climbs, the harder its mistakes are to spot before they matter.

A practical rule: climb one step at a time. Run an agent at level 2 for a few weeks. If its drafts rarely need fixing, consider level 3 with approvals. Level 4 needs an owner, logs and someone who checks them.

## Ready-made agents you already have

You do not have to build anything to use an agent. Microsoft ships several. As of December 2026, Microsoft Support lists these agents built by Microsoft [3]:

| Agent | Where it appears | What it is for |
|---|---|---|
| Researcher | Left navigation in the Copilot app | Multi-step research across work data and the web |
| Analyst | Left navigation | Data analysis and data-driven decisions |
| Visual Creator | Left navigation | Images and visual concepts |
| Idea Coach, Writing Coach, Prompt Coach, Learning Coach, Career Coach | Add them from **All agents** | Coaching for ideas, writing, prompts, learning and career |

To find them, sign in at microsoft365.com and select **Agents** in the left navigation. "Feature availability varies by subscription type." If an agent is missing, you may lack a Copilot license or your admin may not have enabled it [3].

Trying one of these is the fastest way to feel the difference between chat and agent. Give Researcher a real question, such as "What did we decide about the supplier switch in the last three months, and what is still open?" Watch it plan steps and pull from several sources before it answers.

**Flag on the unit 12 video.** One video of the next unit also lists a Facilitator and an Interpreter agent in Teams meetings as included with a Copilot license. Those meeting features exist in Teams, but they are not on Microsoft's "agents built by Microsoft" list for the Copilot app [3]. Check your own Teams client before you promise them to users.

### What your license gives you, as of December 2026

Agent access depends on which Copilot experience you have. Microsoft's Copilot overview, last updated November 30, 2026, says [4]:

| Experience | Agents included |
|---|---|
| Copilot Chat (Basic) | "Access to agents that use web data. Pay-as-you-go work data agents." Declarative agents grounded in instructions and public websites are included. |
| Microsoft 365 Copilot (Basic) | Same as Copilot Chat (Basic) |
| Microsoft 365 Copilot (Premium) | "Access to agents that use web and work data (Microsoft Graph and Work IQ)" |
| Usage-based billing | "Access to Cowork, Code, Autopilot, and other agents that use web and work data", "billed based on consumption" |

Copilot Studio and the other "Other Copilot products" are "independently licensed" [4]. If you are not sure which experience you have, [unit 1 on which Copilot you have](https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/) has a quick test.

## Three ways to build a Copilot agent

The unit video names three build paths. They still hold, with one name change.

| Path | Tool | For whom | What you get |
|---|---|---|---|
| No-code | **Agent Builder** in the Copilot app | Anyone with access | Declarative agents with instructions, knowledge and skills [6] |
| Low-code | **Copilot Studio** | Makers who need workflows, connectors and lifecycle control | "managed workflows, connectors, and application lifecycle capabilities" [5] |
| Pro-code | **Microsoft Foundry**, Microsoft 365 Agents SDK, Agents Toolkit, Work IQ Dev Tools | Developers | Full control, custom engines, source control [5][7] |

**Flag on the video.** The second video says "Azure AI Foundry". The platform is now called **Microsoft Foundry**, which Microsoft describes as "a trusted platform that empowers developers to build AI agents, models, and apps." Microsoft Learn lists the old brands as "Azure AI Studio / Azure AI Foundry" [7].

The first video spends time on the **Microsoft Agent Framework**. That is a developer framework, not a tool for business users. Microsoft calls it "the direct successor" of Semantic Kernel and AutoGen, "created by the same teams", and its overview page still marks it as "currently in public preview" as of December 2026 [8]. One line from that page is worth repeating to anyone excited about agents: "if you can write a function to handle the task, do that instead of using an AI agent" [8]. Not every problem needs an agent.

For most readers of this course the order is simple: try the ready-made agents, build a read-only agent in Agent Builder, and move to Copilot Studio only when you need actions. The next unit walks you through the build. Agents grounded on a single SharePoint site get their own treatment in [unit 13 on SharePoint agents](https://www.m365.fm/learn/course/copilot-productivity-professional/sharepoint-agents/).

## Which tasks to hand to an agent

This is the real skill of the unit. The technology question is easy. The hard question is which of your tasks to give away.

Use three tests. A task fits an agent when it is:

1. **Repeatable.** It comes back weekly or daily in a similar form.
2. **Checkable.** You can tell quickly whether the result is right.
3. **Sourced.** The right answer lives in documents or systems you can point to.

| Good first agent tasks | Keep with people |
|---|---|
| Answering recurring questions from a policy site | Performance reviews and personnel decisions |
| Drafting a weekly status from known sources | Contract commitments and prices |
| Collecting open items from meetings | Deleting data, payments |
| Checking a document against a checklist | Messages to many people at once without review |
| Onboarding questions from new team members | Anything where "sounds right" is not good enough |

### The hand-off checklist

Before you start an agent project, answer these in writing:

- [ ] What is the one job, in one sentence?
- [ ] Who asks for it today, and how often?
- [ ] Which sources hold the right answer? Who owns them?
- [ ] Are those sources current and shared only with the right people?
- [ ] Does the agent need to act, or only answer and draft?
- [ ] If it acts, who approves, and can the action be undone?
- [ ] How will you know in two weeks whether it works?

If you cannot name the sources or their owner, stop. An agent built on content no one maintains will be wrong with confidence within months. That is a content problem, and [unit 10 on business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/) covers how to fix it.

## Worked example: from "HR questions" to a scoped agent

A 300-person company gets about 40 HR questions a week by email. Most are about leave, travel expenses and benefits. The HR lead wants "an agent for HR questions". Here is how the unit's ideas sharpen that wish.

**Step 1: narrow the job.** "HR questions" is too broad. Performance and conflict cases need a person. The team picks one job: answer questions about leave and travel expenses from the official policies.

**Step 2: check the sources.** The leave policy is on the HR SharePoint site. The travel policy exists in two versions, a 2024 PDF and a 2026 page. The old PDF gets archived first. Otherwise the agent would quote both.

**Step 3: choose the autonomy level.** Level 1, retrieve. The agent answers and links the policy page. It does not file leave requests. Filing would be level 3, which needs approvals and a low-code tool.

**Step 4: choose the type and tool.** A declarative agent in Agent Builder is enough. It uses Copilot's model, inherits Microsoft 365 security, and employees see only policy pages they can already open [1][9].

**Step 5: define success.** After two weeks, HR counts email questions on leave and travel. The target is a visible drop, with no wrong answers reported.

What the team did not do is just as telling. They did not connect the payroll system. They did not let the agent send emails. They did not grant the agent access to personnel files. Each of those may come later, one rung at a time.

## Common mistakes

- **Calling every chat an agent.** If it has no defined job and no defined sources, it is a prompt, not an agent.
- **Starting at the top of the ladder.** Teams try an autonomous agent first, then lose trust after one wrong action. Start with retrieve or draft.
- **Treating the agent as the fix for bad content.** An instruction cannot repair two pages that contradict each other.
- **Assuming sharing an agent shares access.** It does not. Users still need permission to each source [9].
- **Confusing agent types.** A declarative agent waits for the user. A custom engine agent can act on its own and needs its own compliance work [1].
- **Trusting confident answers.** Agents sound equally sure when they are wrong. Microsoft warns that AI mistakes "may be hard to detect" [2].
- **No owner.** Every agent needs a person who keeps its sources current and answers for its results.

## Limits as of December 2026

- **Agent Builder agents cannot call external services and do not run in Teams group or 1:1 chats.** Actions, connectors and workflows need Copilot Studio [6]. Unit 12 covers the remaining builder limits.
- **Declarative agents do not start on their own.** Proactive behavior needs a custom engine agent [1].
- **License decides capability.** Work-data agents need the Premium experience or pay-as-you-go; Cowork and Autopilot are billed by consumption [4].
- **Names change fast.** Azure AI Foundry is now Microsoft Foundry [7]. Expect more renames.
- **Some building blocks are in preview.** The Microsoft Agent Framework and Work IQ Dev Tools are both marked preview on their Microsoft Learn pages [5][8].

Governance, risk controls and the admin view of agents are covered in [unit 18 on controlling agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/). Agents that take multi-step work off your plate with approvals are the topic of [unit 15 on Cowork in practice](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/).

## FAQ

### What is a Copilot agent in simple terms?

It is a version of Microsoft 365 Copilot set up for one job. It gets instructions, chosen knowledge sources and sometimes actions. Microsoft calls agents "specialized AI assistants tailored to specific domains" that can retrieve information, summarize data or take actions such as sending emails [1].

### What is the difference between Copilot and a Copilot agent?

Copilot is the general assistant. You can ask it anything and it searches broadly. An agent is narrow. It follows fixed instructions, reads the sources its builder connected and can be allowed to act. Agents run inside Copilot and use its model unless they are custom engine agents [1].

### Is a Copilot agent the same as a chatbot?

No. A chatbot answers questions in a chat window. An agent works toward a goal and can do part of the work, for example fill a form or update a record. That ability to act is the main benefit and the main risk [1][2].

### What is a declarative agent?

A declarative agent uses Copilot's own orchestrator and models plus your instructions, knowledge and actions. It is hosted in Microsoft 365, waits for the user to start it and "inherits Microsoft 365 compliance, RAI, and security standards" [1]. Agent Builder creates declarative agents [6].

### Which Copilot agents are included with my license?

As of December 2026, Copilot Chat (Basic) includes agents that use web data, with work-data agents on pay-as-you-go. Microsoft 365 Copilot (Premium) includes agents that use web and work data. Cowork, Code and Autopilot are billed by consumption [4]. Researcher and Analyst availability "varies by subscription type" [3].

### Can a Copilot agent act without me?

A declarative agent cannot. It relies on user-initiated interactions [1]. Custom engine agents and certain Microsoft agents can start from triggers or run toward goals on their own [1][4]. Microsoft advises caution where actions are "irreversible or highly consequential" [2].

### Do I need to code to make a Copilot agent?

No. Agent Builder in the Copilot app is a no-code tool that builds declarative agents from a plain-language description [6]. Copilot Studio is low-code, and Microsoft Foundry and the Agents SDK are for developers [5][7]. Unit 12 shows the no-code route.

## Conclusion and next steps

A Copilot agent is Copilot with a job description, a reading list and, sometimes, a set of keys. The job description and reading list are in your hands. The keys are where you need care. Start with declarative agents, stay low on the autonomy ladder until results earn trust, and pick tasks that are repeatable, checkable and sourced.

**Your next steps**

1. Open **Agents** in the Copilot app and run one real task with Researcher or Analyst [3].
2. Write down three tasks from your week and score each against the three tests: repeatable, checkable, sourced.
3. For the best candidate, fill in the hand-off checklist above and name the source owner.
4. Decide the autonomy level. For a first agent, choose retrieve or draft.
5. Continue with [unit 12: build your first agent](https://www.m365.fm/learn/course/copilot-productivity-professional/build-your-first-copilot-agent/), which turns your chosen task into a working agent in Agent Builder.

Want more depth? Read [How to build AI agents in Microsoft 365: 3 ways compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/) and [Microsoft 365 Copilot agents worth using at work](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-agents-worth-using-at-work/), or look up [AI agent](https://www.m365.fm/entity/ai-agent/), [declarative agent](https://www.m365.fm/entity/declarative-agent/), [custom engine agent](https://www.m365.fm/entity/custom-engine-agent/), [Researcher agent](https://www.m365.fm/entity/copilot-researcher-agent/) and [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/) in the m365.fm glossary. All 20 units, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Agents for Microsoft 365 Copilot overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/agents-overview (S)
2. Application card: Microsoft Copilot (for organizations), formerly the transparency note (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-transparency-note (S)
3. Agents built by Microsoft. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/agents-built-by-microsoft (S)
4. What is Microsoft Copilot? Copilot overview with license comparison (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
5. Choose a development tool for declarative agents (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/declarative-agent-tool-comparison (S)
6. Agent Builder overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder (S)
7. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
8. Microsoft Agent Framework overview. Microsoft Learn. https://learn.microsoft.com/en-us/agent-framework/overview/agent-framework-overview (S)
9. Share and manage agents built in Agent Builder (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/agent-builder-share-manage-agents (S)
10. Agent users in Microsoft Entra Agent ID (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/entra/agent-id/agent-users (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 11 "What an agent is". Videos: N2F-P36BbX4 (agent vs chatbot, Microsoft Agent Framework; framework status checked, still public preview per [8]), 4CQLtLp7Dh4 (three build paths; "Azure AI Foundry" flagged as renamed; "every agent has its own Entra identity, mailbox, OneDrive" flagged as true only for a class of always-on agents).
- The Facilitator/Interpreter claim from the unit 12 video Sdpqv569A18 is flagged here because the ready-made agents section sits in this unit; the IDC forecast from that video is not repeated.
- Boundary to unit 12: no build walkthrough, no field limits, no test plan, no sharing steps. Boundary to units 13, 15, 18: SharePoint agents, Cowork and governance only named with links.
- Our own recommendations without a Microsoft source, worded as such: the autonomy ladder (planning tool, explicitly labeled as not a Microsoft category), the three tests, the hand-off checklist, the worked example (illustrative company).
- Volatile: license matrix [4], ready-made agent list [3], Agent Framework preview status [8], Work IQ Dev Tools preview [5].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 11 section of the big guide `microsoft-365-copilot-agents.md`, the English video summaries (N2F-P36BbX4, 4CQLtLp7Dh4) and the German transcripts of 4CQLtLp7Dh4 and Sdpqv569A18.
- Re-verified online today: agents overview [1] (definition, components, layers, full declarative vs custom engine table incl. proactive interactions, hosting, tools); application card [2] (spectrum sentence, caution quote, overreliance quote); agents built by Microsoft [3] (now eight agents incl. Learning Coach and Career Coach, more than the big guide listed); Copilot overview [4] (license matrix incl. usage-based billing row); tool comparison [5]; Agent Builder limits [6]; Foundry rename [7]; new sources [8] Agent Framework (successor of Semantic Kernel and AutoGen, public preview) and [9] sharing does not grant source access.
- Word count (`wc -w`, H1 to end of conclusion): 4,224.
- Competitive pages fetched: Microsoft Copilot 101 AI agents page, petri.com, Microsoft Learn training unit.
- Internal links checked in repo data: course page (3x); units 1, 10, 12, 13, 15, 18; blog posts how-to-build-ai-agents-in-microsoft-365-three-ways-compared and microsoft-365-copilot-agents-worth-using-at-work (data/blog_i18n/status.json); entities ai-agent, declarative-agent, custom-engine-agent, copilot-researcher-agent, microsoft-foundry, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-checked [3] (eight Microsoft-built agents incl. Learning Coach and Career Coach confirmed; five coaches added from All agents), [4] (license rows, Copilot Chat declarative-agent sentence, usage-based billing row, page updated November 30, 2026), [5] (only Work IQ Dev Tools marked preview; Copilot Studio quote case fixed), [6] (Agent Builder limits), [8] (Agent Framework still public preview).
- Entra identity flag reworded and sourced: new source [10] (Entra agent users are optional, mailbox and Teams presence only when an agent needs its own user identity). OneDrive not claimed.
- Cross-check: Cowork, Code and Autopilot under usage-based billing, consistent with units 1-10.
- Word count (`wc -w`, H1 to end of conclusion): 4,252.

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line and aligned the About box with units 1-10 ("unit 11 of 20", one sentence on scope; prev/next links to units 10 and 12 checked against artikel-slugs.txt).
- Overlap with unit 12: merged the two Agent Builder limit bullets into one with a pointer to unit 12; building steps stay in unit 12, SharePoint agents in unit 13.
- Short answer covers the search intent; meta title 51, description 147 characters; FAQ 7 questions; course page linked 2x.
- Word count (`wc -w`, H1 to end of conclusion): 4,279.
