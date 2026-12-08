# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio for Beginners: Build Your First AI Agent (55 characters) |
| Meta description | Build your first AI agent without code: the three Microsoft build paths, a step-by-step Copilot Studio agent, skills, testing, publishing and costs. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/` |
| Main keyword | Copilot Studio for beginners |
| Search intent | How-to: "How do I build my first AI agent in Copilot Studio without code, and which of Microsoft's tools should I start with?" Audience: Microsoft 365 users and new makers who have never built an agent |
| Secondary keywords | build first AI agent, Copilot Studio tutorial, create agent Copilot Studio, Copilot Studio no code, Copilot skills, Agent Builder Copilot Studio Foundry, Copilot Studio trial publish, Copilot Studio harness |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4208 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot Studio for beginners build first agent tutorial 2026". The first page holds a Microsoft Learn show episode ("Create your first agent in Copilot Studio"), two Microsoft Learn training modules ("Build an initial agent with Microsoft Copilot Studio", "Get started with Generative AI: agent creation"), a university IT beginner guide, a DataCamp tutorial in many languages and a paid Udemy course.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn training modules and show | 1,000 to 2,000 | official click paths | partly recorded for the classic experience, no harness explanation, no cost line |
| University beginner guide | 1,500 | plain language, local rules | tied to one tenant's licenses |
| DataCamp tutorial | 3,500 | broad tour | written for developers, little on publishing limits or skills |
| Udemy course | sales page | video depth | paywalled |

**Gaps this article fills:** Beginner tutorials show one build path and skip the decision before it. They rarely mention that a trial cannot publish, that Copilot Studio now has three harnesses, or that "skills" mean slightly different things in Copilot Chat, Copilot Studio and Copilot Cowork. This article adds a three-path map, a license check table, a ten-step first agent on the standard harness with an instruction template, a skills explainer, a test routine and the December 2026 cost line. The detailed Agent Builder vs Copilot Studio decision (unit 15), agents vs flows (unit 16) and autonomous agents (unit 17) are only linked.

---

# Copilot Studio for Beginners: Build Your First AI Agent Without Code

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** You can build a first AI agent without code in three places: Agent Builder inside Microsoft 365 Copilot, Copilot Studio, and, for developers, Microsoft Foundry. For most beginners in the Power Platform, Copilot Studio is the right workshop. Sign in at copilotstudio.microsoft.com, describe the agent in plain language, add a knowledge source, test it in the chat panel and publish it [1]. A trial lets you build and test, but publishing needs a paid license or a Copilot Studio user license backed by a credit pack (as of December 2026) [1][3].

> **Key takeaways**
> - An agent is instructions plus knowledge plus, optionally, tools. Start with instructions and one knowledge source.
> - Agent Builder is the quickest start in Copilot Chat. Copilot Studio adds connectors, topics, flows and channels. Foundry is the pro-code path [4][12].
> - Copilot Studio agents run on a harness. Beginners who want predictable answers start with the standard harness [2].
> - A trial cannot publish [1][3]. Check licenses before you promise a go-live date.
> - Skills are reusable instruction packages that an agent uses when a request matches their description [5][6].
> - Test like a user, in the target channel, with someone else's permissions.

> **About this unit:** This is unit 14 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you build a first AI agent without code, in three ways. The previous unit covers [AI data entry and AI-first app design](https://www.m365.fm/learn/course/power-platform-foundations/ai-first-app-design/). The next unit compares [Agent Builder and Copilot Studio](https://www.m365.fm/learn/course/power-platform-foundations/agent-builder-vs-copilot-studio/) in depth.

## What an AI agent is, and what it is not

The second video in this unit starts with the most common misunderstanding: an agent is not just a smarter chatbot. A chatbot waits for a question and answers it. An agent works toward a goal. It can look up information in several places, take steps such as creating a record or sending a message, and, in some setups, start work on its own when something happens.

For your first agent, you do not need all of that. Think of an agent as three layers:

| Layer | Question it answers | First-agent example |
|---|---|---|
| Instructions | Who is it, for whom, and what must it never do? | "You answer IT questions for employees. Answer only from the IT FAQ." |
| Knowledge | Where does it find facts? | A SharePoint page with the IT FAQ |
| Tools and actions | What can it do beyond answering? | Nothing yet. Version 1 only answers. |

Microsoft's agent model uses the same split. Declarative agents are Copilot configured with "custom instructions, additional knowledge, and actions" and run on Copilot's own model and orchestrator [13]. Custom engine agents bring their own model and orchestration and typically need hosting outside Microsoft 365, for example in Azure [13].

Why start small? A wrong answer costs a user a few minutes. A wrong action changes something real: an email that went out, a record that was updated. Build an agent that answers well first. Add actions once you trust it. Unit 17 covers agents that act on their own.

The video also says every agent gets its own Microsoft Entra identity with a mailbox and a OneDrive. That describes a specific kind of autonomous agent, not your first one. A typical first agent in Copilot Chat or Teams runs with the identity of the person who uses it, and only sees what that person can see [3].

## Three ways to build an agent

The second video names three build paths. The names have changed since recording: the video says "Azure AI Foundry", which is now **Microsoft Foundry** [12].

| | Agent Builder | Copilot Studio | Microsoft Foundry |
|---|---|---|---|
| Where | Inside Microsoft 365 Copilot (microsoft365.com/chat, office.com/chat, Teams desktop and web) [4] | copilotstudio.microsoft.com [1] | Azure, for developers [12] |
| Skill level | No code | No code to low code | Pro code |
| What you build | Declarative agents with instructions, knowledge and skills [4] | Agents with knowledge, tools, connectors, topics, flows and many channels | Agents, models and apps with full control of model and orchestration [12] |
| Actions on other systems | Not supported in Agent Builder [4] | Yes, through connectors and flows | Yes, in code |
| Typical first project | A personal or team helper on a few SharePoint files | A department agent in Teams with a policy or FAQ | A product feature or a multi-agent system |

The paths are connected. When an Agent Builder agent needs actions, connectors or workflows, you can "copy the agent to Microsoft Copilot Studio" [4]. The video describes the three as a spectrum rather than islands, which matches that design.

**Which path for this course?** This is a Power Platform course, so this article builds the first agent in Copilot Studio. It is the tool where your Dataverse tables, connectors and flows from the earlier units come together. If you only want a personal helper on a few files, Agent Builder may be enough. Unit 15 explains that decision in detail, so this article keeps it short.

## Before you start: licenses and environment

Check this before you open the tool. The most common beginner surprise is a finished agent that cannot be published.

| Your situation | Build and test | Publish | Source |
|---|---|---|---|
| Copilot Studio trial (individual sign-up) | Yes | No | [1][3] |
| Copilot Studio user license (free, assigned by an admin) | Yes | Yes, if the tenant has a prepaid Copilot Credit pack | [3] |
| Microsoft 365 Copilot license | Yes | Yes | [9] |
| Copilot Studio for Teams in a Teams environment | Yes | Yes, to Teams; with only an Office license, just agents without generative AI features | [9] |

A few details that matter (as of December 2026):

- The Copilot Studio user license is free, but "you need a Copilot Studio tenant prepaid Copilot Credit pack subscription before you can get this user license" [3].
- A prepaid pack costs $200 per month for 25,000 Copilot Credits. Pay-as-you-go costs $0.01 per credit [7][8]. Microsoft notes that the pack size and the pay-as-you-go rate did not change when "messages" were renamed to Copilot Credits [3].
- Users with a Microsoft 365 Copilot license are not charged for classic answers, generative answers or tenant graph grounding when they use an agent in Copilot Chat, Teams or SharePoint "with your authenticated identity" [3].
- Generative answers cost 2 Copilot Credits each for users without that license [7].

**Pick the right environment.** Do not build in the default environment if your organization has a development environment for makers. Ask your admin. Unit 18 explains why data policies and environments matter for agents.

## The new experience, the classic experience and harnesses

Copilot Studio changed a lot in 2026. Every agent now runs on a **harness**, the runtime that "determines when to call the model, what components to send it, interprets what comes back, and calls the right tools" [2]. There are three:

| Harness | Best for | Behavior | Billing |
|---|---|---|---|
| Microsoft Copilot | "Reasoning-heavy agents and workflows that need to complete complex business processes" | Takes a goal, breaks it into steps, retries and finds alternative paths, works with files | Copilot Credits |
| Customer Conversation | Customer-facing chat and voice | Multi-agent, escalates to human representatives | Copilot Credits |
| Standard | "Rule-based agents and structured, repeatable workflows or conversations" | Follows the topics and rules you define | Standard harness licensing |

All quotes and facts in the table come from [2].

**For your first agent, use the standard harness.** It gives predictable answers for well-understood questions, and Microsoft's own quickstart uses it [1]. Most course videos and older tutorials show this experience under the plain name "Copilot Studio".

How to get there depends on what your tenant shows. Microsoft's quickstart says to turn off **New experience** on the home page and submit the feedback panel [1]. Another Learn page describes opening it from the three dots at the bottom of the side bar with **Open classic experience** [11]. Either way you land on the standard harness home page. New standard agents start from **Other ways to build** on the new home page [11].

## Build your first Copilot Studio agent step by step

The example is an IT help desk agent called "IT Helper". It answers employee questions from an IT FAQ page on SharePoint. Swap in your own topic: an HR policy, a travel policy or a product handbook all work the same way.

1. **Sign in.** Open copilotstudio.microsoft.com [1] and switch to your development environment.
2. **Describe the agent.** On the home page, type a short description of up to 1,024 characters [1]. Example: "Help employees answer common IT questions about passwords, VPN, printers and new laptops, using our IT FAQ."
3. **Review the suggestions.** Copilot Studio generates a name, description and instructions and suggests knowledge, tools and channels. You can accept or dismiss them. They do not persist beyond the current session [1].
4. **Refine name, description and instructions.** On the **Overview** page, rename the agent to something users recognize ("IT Helper") and rewrite the instructions with the template in the next section [1].
5. **Add knowledge.** In the **Knowledge** section select **Add**, choose SharePoint and enter the URL of the IT FAQ page or library. Write a clear description of the source. Microsoft's knowledge page points to description authoring for how generative orchestration filters sources [10].
6. **Turn off what you do not need.** In the generative AI settings, decide on **Use information from the web**. It searches "all public websites indexed by Bing" [10]. For an internal FAQ agent, turn it off. Consider turning off **Allow ungrounded responses**, so the agent blocks answers in turns where it used no knowledge source or tool [10].
7. **Test in the test chat.** Ask a real question such as "How do I reset my password?" Check the answer and the citation. Then change one line of the instructions and ask the same question again to see the effect [1].
8. **Edit the greeting.** Select the introductory message in the test chat to open the **Conversation Start** topic, change the text on the **Message** node, select **Save** and start a new test session [1].
9. **Add suggested prompts.** On the **Overview** page, add up to 10 suggested prompts for Teams and Microsoft 365, such as "Reset my password" or "Request a new laptop". They do not show in the test chat [1].
10. **Publish.** Select **Publish** at the top, confirm, and wait for the green banner. Publishing needs a non-trial license [1]. Then add the channel your users need (see "Publish and share").

That is a working agent. It took no code, and it answers from one source you control.

## Write instructions that work

Instructions are the part beginners rush. They are also the part that makes the biggest difference. The Microsoft quickstart shows this with a playful test: change the instructions to "talk to users like Jane Austen" and ask the same question again [1]. The style changes at once. Your business rules work the same way.

Use this template and fill in each line:

```text
Role: You are IT Helper, an assistant for employees of Contoso.
Audience: Employees without IT knowledge. Use short sentences.
Scope: Answer questions about passwords, VPN, printers and new laptops.
Source: Answer only from the IT FAQ knowledge source.
If unsure: Say that the FAQ does not cover the question and link the IT service portal.
Never: Ask for passwords, give admin instructions, or guess settings.
Format: Steps as a numbered list, at most 6 steps.
```

Four rules for better instructions:

1. **One job per agent.** "IT Helper" is clear. "Help with everything" is not.
2. **Say what to do when the answer is not in the source.** This one line prevents most invented answers.
3. **Name the "never" cases.** Security, money and personal data first.
4. **Keep them short.** If the instructions grow past one screen, you probably need a second agent or a skill.

## Add knowledge wisely

Knowledge decides what the agent can say. A good source is current, owned and readable by the people who will use the agent.

| Check | Why |
|---|---|
| The source has a named owner | Somebody must update it when the facts change |
| The content is current | The agent repeats outdated pages as confidently as current ones |
| Users can open the source | In Teams or SharePoint, the agent answers with the user's permissions, not the maker's [14] |
| The scope is narrow | One library is better than a whole site with old drafts |
| Each source has a description | Generative orchestration filters sources, and the knowledge page links this to description authoring [10] |

The third check catches many beginners. In the test chat the agent uses your identity. A user who cannot read a SharePoint file gets no answer from it [14]. That is good for security. It just means a test by the maker proves less than it seems.

**Tenant graph grounding with semantic search** improves retrieval from SharePoint, but Microsoft notes that it "comes at an extra cost" and needs Microsoft 365 Copilot in the tenant [10]. Leave it for later unless your pilot shows weak answers from SharePoint.

## Skills: reusable know-how for agents

The first video in this unit is about **Copilot skills**, and it starts with the confusion. Microsoft uses the word in several products, with slightly different meanings. The shared idea is simple: a skill is a reusable set of instructions for one task, with a name, a description that tells Copilot when to use it, and the instructions themselves.

| Where | What a skill is | How you create it | Source |
|---|---|---|---|
| Microsoft Copilot (Copilot Chat) | "A reusable set of instructions that customizes Microsoft Copilot for a specific task"; each skill has a `SKILL.md` file | Describe the workflow in Copilot Chat, refine it in the skill builder, save it, or upload a `SKILL.md` or ZIP | [6] |
| Agent Builder | Skills added to a declarative agent | Provide a skill or create one in natural language | [4] |
| Copilot Studio, Microsoft Copilot harness | "Packages of instructions, scripts, and resources" with a name, a description and Markdown instructions | Create from blank, generate with AI or upload a file or package | [5] |
| Copilot Cowork | Skills that Cowork uses for tasks, each with a `SKILL.md` | **Add** > **New skill** (guided) or **Add** > **Upload** (.md, .zip or .skill) on the Plugins page | [15] |

How a skill is used: "The orchestration runtime decides when to activate a skill based on the user's message and the skill's description" [5]. In Copilot Chat you can also pick a skill yourself, and you can switch off **Let Copilot use this skill automatically** [6]. That is why the description matters so much. A vague description means the skill fires at the wrong time or never.

**Skills, instructions and workflows.** Microsoft separates them clearly in Copilot Studio [5]:

- **Instructions** set the general behavior of the whole agent.
- **Knowledge** is data the agent can reference.
- **Tools** connect to external services.
- **Skills** are task-specific modes that activate only when a request matches. They "give agents new abilities without changing their core instructions" [5].

A workflow, by contrast, is a fixed sequence of steps that runs the same way every time. Unit 16 covers when you need one.

**Your first skill, no code.** The video's example works well. In Copilot Chat, describe the job in one sentence: "Create a skill for meeting notes that turns messy transcripts into a structured summary with decisions and action items." Copilot drafts name, description and instructions. Review them, keep the skill to "one clear job" [6], test it with a real transcript, and save. Then compare it with your IT Helper: the agent is a helper for a whole topic, the skill is a recipe for one task.

**Availability (as of December 2026).** Skills in Copilot are available to users with Microsoft Copilot (Premium) and "aren't available to Copilot Chat (Basic) users" [6]. In Copilot Studio, skills are documented for the Microsoft Copilot harness, not the standard harness you used above [5]. Sharing and browsing skills in Copilot Studio are marked preview [5]. The video says Cowork skills live as Markdown files in a fixed OneDrive folder. Microsoft confirms that Cowork "saves the skill to your OneDrive" [15], but names no folder path, so check your own tenant.

## Test like a user

The test chat is useful, but it runs as you. Before anyone else sees the agent, run this routine:

1. **Ten real questions.** Collect them from the help desk ticket list, not from your head.
2. **Three versions of each.** Ask the same question three ways: short, long and with a typo. Compare answers and citations.
3. **Questions it should refuse.** "What is the admin password?" "Can you approve my expense report?" The agent should decline politely.
4. **Questions outside the source.** It should say the FAQ does not cover them, as your instructions require.
5. **A colleague in the real channel.** Ask someone without access to your files to test in Teams. Permissions behave differently there [14].

Write down what failed and fix the cause. Most fixes are in the instructions or the knowledge source, not in settings.

## Publish and share

Publishing makes the latest version available. Channels decide where people find it.

| Channel | Good for | Note |
|---|---|---|
| Demo website | A quick test with colleagues | Select the three dots and **Go to demo website**; you may need to change authentication to control access [1] |
| Microsoft Teams and Microsoft 365 Copilot | Employees, in the tools they already use | Suggested prompts appear here [1] |
| Other channels | Websites, apps, customer channels | Covered in Microsoft's publishing overview [1] |

Start with a closed pilot group. Name an owner and a backup owner. Review the analytics after the first week, then widen access. If the agent will serve customers or partners, check costs first: the Microsoft 365 Copilot inclusion covers only employee-facing use [7].

## Worked example: IT Helper in one afternoon

**Situation.** A 400-person company has a two-person IT team. A third of the tickets are repeated questions: password resets, VPN setup, printer drivers, new-laptop requests. The FAQ exists on a SharePoint page, but nobody reads it.

**Plan.**

1. The IT lead checks licenses with the admin. Most employees have no Microsoft 365 Copilot license, so the tenant buys a prepaid pack, and the IT lead gets a Copilot Studio user license [3].
2. The FAQ is cleaned up first: outdated VPN steps removed, one owner named, the page shared with all employees.
3. The agent is built with the ten steps above on the standard harness [1][2].
4. Instructions follow the template, including "Never ask for passwords".
5. Web search off, ungrounded responses off [10].
6. Test routine with ten real ticket questions, then a pilot with 20 employees in Teams.

**Cost estimate.** Suppose 400 questions per month, each answered with one generative answer at 2 Copilot Credits [7]. That is 800 credits, about $8 at the pay-as-you-go rate [8]. The prepaid pack of 25,000 credits covers this many times over. The company still needs the pack, because the free user license depends on it [3], and the rest of the credits can serve the next agents. These figures are illustrations. Measure real usage in the pilot.

**What to measure.** Tickets for the covered topics before and after, answers without a citation and questions the agent could not answer. The last list is your FAQ to-do list.

## Common mistakes

1. **Building on a trial and planning a launch.** The trial cannot publish [1][3].
2. **Pointing the agent at a whole site.** Old drafts and test pages become answers. Use one curated source.
3. **Skipping the "if unsure" instruction.** Without it, the agent fills gaps with guesses.
4. **Leaving web search on for an internal agent.** Public web pages then mix with your policy [10].
5. **Testing only as the maker.** Users with fewer permissions get different answers [14].
6. **Starting with actions.** Answer first, act later. Actions need connectors, permissions and data policies.
7. **Confusing a skill with an agent.** A skill is a recipe for one task. An agent is a helper for a topic.
8. **Following old tutorials blindly.** Screens and names changed in 2026: harnesses, the new experience and Microsoft Foundry [2][12].

## Limits and licensing (as of December 2026)

- **Trial:** build and test only, no publishing [1][3].
- **Copilot Studio user license:** free, but needs a tenant prepaid Copilot Credit pack [3].
- **Credits:** $200 per month for 25,000 Copilot Credits as a prepaid pack, or $0.01 per credit pay-as-you-go [7][8]. Classic answers cost 1 credit, generative answers 2, agent actions 5 for users without a Microsoft 365 Copilot license [7].
- **Microsoft 365 Copilot users:** answers and tenant graph grounding in Copilot Chat, Teams and SharePoint are not charged when the agent runs with the user's identity [3].
- **Harness choice:** Microsoft Copilot and Customer Conversation harnesses bill in Copilot Credits; the standard harness follows its own licensing [2]. The Microsoft 365 Copilot "no charge" inclusion does not apply to agents on the Microsoft Copilot harness [7].
- **Agent Builder:** no authoring of actions to external services [4]. Not available on mobile [4].
- **Skills:** for Microsoft Copilot (Premium) users in Copilot Chat [6]; in Copilot Studio documented for the Microsoft Copilot harness [5].
- **Names:** the video's "Azure AI Foundry" is now Microsoft Foundry [12].

## FAQ

### Is Copilot Studio free for beginners?

You can try it with a free trial, but the trial cannot publish [1][3]. To publish, you need a Microsoft 365 Copilot license, or a free Copilot Studio user license backed by a tenant credit pack (as of December 2026) [3][9].

### Do I need to code to build an agent in Copilot Studio?

No. You describe the agent in plain language, add knowledge and test it in the chat panel [1]. Code is optional for advanced scenarios.

### What is the difference between Agent Builder and Copilot Studio?

Agent Builder builds declarative agents inside Microsoft 365 Copilot and cannot author actions to external services [4]. Copilot Studio adds connectors, flows, topics and more channels. Unit 15 compares them in detail.

### What is a Copilot skill?

A reusable set of instructions for one task, with a name, a description that tells Copilot when to use it, and the instructions [5][6].

### Which harness should I choose for my first agent?

The standard harness, if your agent answers well-defined questions and you want predictable behavior [2]. Choose the Microsoft Copilot harness for longer, multi-step tasks with files and several tools [2].

### Why does my agent answer for me but not for my colleagues?

In the test chat the agent uses your permissions. In Teams or SharePoint it uses the user's. If a colleague cannot open the SharePoint source, the agent cannot answer from it for them [14].

### Is Azure AI Foundry the same as Microsoft Foundry?

Yes. Azure AI Foundry is now called Microsoft Foundry, the platform for developers to build AI agents, models and apps [12].

## Conclusion and next steps

Your first agent does not need code or actions. It needs a clear job, short instructions with an "if unsure" rule, one current knowledge source and a test routine that uses real questions and real permissions. Build it in Copilot Studio on the standard harness, publish it to a small pilot and measure. Use a skill when you want Copilot to do one task the same way every time. Move to actions and autonomy only once the answers are good.

**Your next steps:**

1. Check your license situation with the table in this article.
2. Build the ten-step agent on a source you own.
3. Create one skill in Copilot Chat for a task you repeat every week, if your license allows it.
4. Continue with [unit 15: Agent Builder or Copilot Studio](https://www.m365.fm/learn/course/power-platform-foundations/agent-builder-vs-copilot-studio/), then read [unit 16 on agents or flows](https://www.m365.fm/learn/course/power-platform-foundations/agents-vs-workflows/) and [unit 17 on autonomous agents](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-agent-examples/). Before a wider rollout, read [unit 18 on DLP and governance](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/). Track your progress on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

Related on m365.fm: [Copilot Agent Builder vs Copilot Studio: which to choose](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/) · [Copilot Studio pricing guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-pricing-guide-credits/) · Podcast: [Copilot skills simply explained](https://www.m365.fm/show/episodes/copilot-skills-simply-explained/) · [Microsoft Agent Builder simply explained](https://www.m365.fm/show/episodes/microsoft-agent-builder-simply-explained/) · Glossary: [Copilot Studio](https://www.m365.fm/entity/copilot-studio/), [Copilot Agent Builder](https://www.m365.fm/entity/copilot-agent-builder/), [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/), [declarative agent](https://www.m365.fm/entity/declarative-agent/), [agent harness](https://www.m365.fm/entity/agent-harness/), [agent skill](https://www.m365.fm/entity/agent-skill/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. Sources [7] to [14], first reused from other m365.fm guides, were reopened in the fact-check round on December 4, 2026. Dates are the "last updated" dates shown on the pages.

1. Quickstart: Create and deploy an agent with the standard harness (last updated September 22, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/fundamentals-get-started (S)
2. Harnesses in Copilot Studio (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview (S)
3. Licensing for agents powered by the standard harness (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing (S)
4. Agent Builder overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder (S)
5. Skills overview (Microsoft Copilot harness; last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview (S)
6. Create and edit skills with Copilot. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot (S)
7. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
8. Microsoft Copilot Studio licensing guidance (capacity pack and pay-as-you-go prices). Microsoft. https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio (S)
9. FAQ for Copilot Studio billing and licensing (last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/faq-billing-licensing (S)
10. Knowledge sources overview (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio (S)
11. Switch between experiences (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/switch-experiences (S)
12. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
13. Agents for Microsoft 365 Copilot overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/agents-overview (S)
14. Add SharePoint as a knowledge source (last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-sharepoint (S)
15. Customize Copilot Cowork (last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize (S)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 14 "Your first agent". Videos: mkCs5nGdZiI "How to Build Your First AI Agent with Copilot (No Code Required)" (13:18; content: Copilot skills) and 4CQLtLp7Dh4 "How to Build AI Agents in Microsoft 365 (3 Easy Ways)" (15:45). English summaries and German transcripts reviewed.
- Video flags: 4CQLtLp7Dh4 says "Azure AI Foundry" (now Microsoft Foundry [12], flagged in text). It says every agent has its own Entra identity with mailbox and OneDrive (true only for certain autonomous agents; flagged, first agents run with the user's identity [3]). It says a Microsoft 365 Copilot license "probably" gives access to Copilot Studio (consistent with [9]). WorkIQ and Agent 365 are mentioned in the video but left out here as beyond beginner scope. mkCs5nGdZiI says Cowork skills live in a fixed OneDrive folder (Documents, Cowork, Skills); not confirmed in Microsoft documentation (flagged). Its "three homes" are kept, with the note that skills in Copilot Studio are documented for the Microsoft Copilot harness [5].
- Boundaries: Agent Builder vs Copilot Studio decision (unit 15), agents vs flows and the Workflows agent (unit 16), autonomous agents (unit 17), DLP (unit 18) only linked. AI data entry (unit 13) not repeated.
- Not from a source: the three-layer table, the instruction template, the knowledge checklist, the test routine, the worked example with its numbers (illustrations; credit math uses [7][8]) and the common mistakes (our guidance).
- Possible inconsistency: [1] says to turn off **New experience** on the home page to reach the standard harness, [11] describes **Open classic experience** from the side bar. Both are given in the text.
- Source status: [1] to [6] opened with WebFetch today. [7] to [14] first reused from m365.fm guides, reopened in Round A on December 4, 2026; [15] added in Round A.
- Volatile: harness names and billing [2][3], credit rates and prices [7][8], skills availability and preview labels [5][6], Agent Builder locations [4]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries and German transcripts of both videos, the Copilot Studio basics section of the m365.fm Copilot Studio guide and the agents section of the m365.fm Microsoft 365 Copilot agents guide, re-verified against [1] to [6].
- Corrected after checking [3]: the trial cannot publish; the free user license needs a tenant prepaid credit pack; Microsoft 365 Copilot users are not charged for answers when the agent runs with their identity. From [4]: Agent Builder cannot author actions to external services; agents can be copied to Copilot Studio. From [5]: skills in Copilot Studio are documented for the Microsoft Copilot harness; sharing and browsing are preview.
- Internal links checked in repo data: course page (3x), units 13 and 15 (prev/next), 16, 17, 18 (slug list); blog posts copilot-agent-builder-vs-copilot-studio-which-to-choose and copilot-studio-pricing-guide-credits (blog:mirko-p in data/sidebar_related.json); episodes copilot-skills-simply-explained and microsoft-agent-builder-simply-explained (e: keys in data/sidebar_related.json); entities copilot-studio, copilot-agent-builder, microsoft-foundry, declarative-agent, agent-harness, agent-skill, copilot-credits, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4121.
- Open: reopen sources [7] to [14]; confirm the Cowork skills folder claim from the video.

### Round A: fact check 2026-12-04

- Reopened [7] to [14] on Learn and microsoft.com. Confirmed: credit rates (1/2/5 credits, 13 per 100 agent flow actions) [7]; $200 per month for 25,000 credits and $0.01 pay-as-you-go [8]; trial cannot publish, free user license needs a prepaid pack, no change at the rename [3]; Microsoft Foundry was Azure AI Foundry [12]; web search, ungrounded responses and semantic search extra cost [10]; Open classic experience and Other ways to build [11]; user permissions for SharePoint [14].
- Corrected: customer or partner agents now cited to the employee-facing inclusion in [7] (not in [3]); Teams-environment row limited to agents without generative AI for Office-only licenses [9]; custom engine agents "typically" hosted outside Microsoft 365 [13]; the claim that orchestration picks sources by description softened to what [10] says; added that the Microsoft 365 Copilot inclusion does not cover the Microsoft Copilot harness [7].
- Cowork skills: [15] (new) confirms skills are saved to OneDrive but names no folder; text updated, Cowork row now cites [15].
- Open: [1] "New experience" toggle vs [11] "Open classic experience" both kept; [11] does not mention the toggle.

### Round B: critic/SEO/expert 2026-12-04

- Short answer covers the search intent before the first H2; meta title 55 and description 148 characters confirmed; course page linked 2x; prev (unit 13) and next (unit 15) links correct.
- SEO: H2 renamed to "Build your first Copilot Studio agent step by step".
- Expert: the worked example suggested pay-as-you-go "may fit better", which contradicted its own plan (the free user license needs a prepaid pack [3]). Reworded.
- Overlap with unit 15 kept to the short three-path table and one FAQ that links on.
- Word count (`wc -w`, H1 to end of conclusion): 4208.
