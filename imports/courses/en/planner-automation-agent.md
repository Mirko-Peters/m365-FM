# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio Planner Agent: Build One Step by Step (52 characters) |
| Meta description | Build a Copilot Studio agent that creates, lists and updates Planner tasks from chat: connector limits, tool setup, testing, publishing and costs. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/planner-automation-agent/` |
| Main keyword | Copilot Studio Planner agent |
| Search intent | Practical: "How do I build an agent in Copilot Studio that creates and updates Microsoft Planner tasks, and when is the built-in Planner Agent enough?" Audience: Power Platform makers, solution architects, team leads who own Planner plans |
| Secondary keywords | Planner connector Copilot Studio, create Planner task from Teams chat, Planner Agent in Copilot, Copilot Studio tools, tool descriptions generative orchestration, publish agent to Teams, Copilot Credits agent action, Planner basic plans only |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,349 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Copilot Studio agent create Planner tasks tutorial Planner connector". Page one is dominated by Microsoft Support pages about the built-in Planner Agent in Copilot (what it can do, how to access it, FAQ) and a Microsoft Q&A thread about connecting Planner through Power Automate. The Planner connector reference on Microsoft Learn ranks for connector-specific queries.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| support.microsoft.com "What can you do with Planner Agent in Copilot?" (updated December 1, 2026) | 900 | official capabilities of the built-in agent | not about building your own; no connector, no cost |
| support.microsoft.com Planner Agent FAQ | 700 | clear limits: no premium plans, no delete, editable fields | built-in agent only |
| learn.microsoft.com "Planner connector reference" | 3,000 | every action, required fields, throttling | reference only; deprecated and current actions mixed; no agent guidance |
| learn.microsoft.com Q&A "How to connect Planner using Power Automate in Copilot Studio" | 400 | real maker question | older flow-based approach, no current tool setup |

**Gaps this article fills:** No ranking page compares the built-in Planner Agent with a custom Copilot Studio agent, and none walks through the current tool setup (descriptions, input filling, end-user authentication, confirmation) with a test matrix, publishing steps and a cost estimate in Copilot Credits. This article does, flags outdated statements in the course video and ends the course with a checklist for production. Generic agent basics are left to unit 13, flow cost to unit 17, triggers to unit 18 and ALM to unit 19.

---

# Copilot Studio Planner Agent: Create and Update Planner Tasks from Chat

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Copilot Studio Planner agent is a custom agent that uses the Planner connector as tools, so people can create, list and update Planner tasks in plain language from Teams or Microsoft 365 Copilot. You add three tools (Create a task, List tasks, Update a task), fix the group and plan, write precise tool descriptions and publish to the Teams and Microsoft 365 Copilot channel [1][5][7]. If you only need personal task help and your users have Microsoft 365 Copilot licenses, try Microsoft's built-in Planner Agent first [2][4].

> **Key takeaways**
> - The Planner connector "currently supports basic plans only." Premium plans are out [1].
> - Required fields: group ID, plan ID and title to create a task; task ID to update one [1].
> - Tool descriptions drive tool choice: "Generative orchestration uses the description to decide when to use the tool" [5].
> - Keep tools on end-user credentials so "users only get data they're allowed to see" [5]. The Planner connection is not shareable anyway [1].
> - Don't add the "Delete a task (Preview)" action unless you really need it [1].
> - Each tool call is an agent action: 5 Copilot Credits, with no charge for Microsoft 365 Copilot licensed users when the agent runs under their identity on the standard harness (as of December 2026) [8].
> - The built-in Planner Agent needs a Microsoft Copilot license and can't delete tasks or work with premium plans [3][4].

> **About this unit:** This is unit 20 of 20, the final unit of **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit puts the course together in one small, useful agent. The previous unit covers [ALM with GitHub Actions and custom connectors](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/), which you will use to ship this agent. After this unit, take the final test on the course page.

## What you are building, and why

Planner is good at holding work and bad at capturing it. Tasks come out of meetings, chats and emails, and someone has to open the plan, find the bucket, type the title, set the date and assign the person. The video of this unit, "Stop Dragging Tasks! Automate Microsoft Planner with Copilot Studio" (about 24 minutes), calls this "digital busywork disguised as productivity." The fix it shows is an agent that turns a sentence such as "add three tasks for the launch: review designs, update pricing, prepare the demo, all due Friday" into three correct Planner tasks.

The finished agent in this unit does three jobs:

1. **Create** one or more tasks in a fixed plan, with bucket, due date and assignee.
2. **List** open tasks, filtered by what the user asks for.
3. **Update** a task: progress, dates, title or assignment.

It deliberately does not delete tasks, change plan settings or touch other plans. Those limits are part of the design, not missing features.

The video's build steps still work as of December 2026. Several statements in its limits chapter need context; they are flagged in the cost and limits section below.

## Built-in Planner Agent or your own agent?

Before you build anything, check what Microsoft already ships. The Planner Agent in Copilot "helps you ask questions about your work, create and update tasks and plans, and create status reports" [2]. It is available in Microsoft Copilot for work, on the web or in Teams, for users with "an active Microsoft Copilot license," unless the admin has disabled it [4].

| | Built-in Planner Agent | Your Copilot Studio Planner agent |
|---|---|---|
| Who can use it | Users with a Microsoft Copilot license [4] | Anyone you share it with; unlicensed use is billed in Copilot Credits [8] |
| Plans | Private tasks, personal basic plans, recently opened meeting plans and shared basic plans; no premium plans [3] | Basic plans through the connector; no premium plans [1] |
| Rules | General purpose | Your conventions: one plan, bucket rules, naming, fixed assignees |
| Review step | AI-generated tasks appear "in draft mode" for approval [3] | You decide, for example with a confirmation before updates [5] |
| Delete | "Deleting tasks and undoing changes aren't supported" [3] | Possible with a preview action, but leave it out [1] |
| Extras | Status reports, task catch-up from email, chat and meetings [2] | Whatever other tools you add, such as a ticket system or an agent flow |
| Effort | Add it from the agent store [4] | Build, test, publish, maintain |

**Use the built-in agent** when licensed users want help with their own tasks across many plans. **Build your own** when you need fixed rules for a team plan, users without Copilot licenses, a link to another system, or a process that must behave the same way every time.

## What the Planner connector can and cannot do

Your agent's abilities are exactly the abilities of the Planner connector. As of December 2026 [1]:

| Item | Detail |
|---|---|
| Plans | "The Planner connector currently supports basic plans only." |
| Create a task | Group ID, plan ID and title required; bucket, dates and assignments optional. A separate "Create a task (Preview)" version also exists |
| List tasks | Group ID and plan ID required |
| Update a task | Task ID required, all other fields optional. "Update a task (V2) (Preview)" also exists |
| Update task details | Task ID plus fields for description, references and checklist items |
| Other actions | Add or remove assignees, create and list buckets, get a task, list plans for a group, list my tasks, delete a task (preview) |
| Triggers | When a new task is created, when a task is assigned to me, when a task is completed |
| Throttling | 100 API calls per connection per 60 seconds; trigger polls every 360 seconds |
| Connection | "This is not shareable connection." Each user creates their own |

Three practical notes:

- **Pick the non-deprecated versions.** The connector lists a deprecated twin for most actions, such as "Create a task [DEPRECATED]." In the tool picker, choose the action without the tag [1].
- **The group ID quirk.** Microsoft notes that for several actions the group ID is needed only to populate the plan dropdown: "Once the dependent dropdown is populated, any value can be inserted into the Group Id field and the action would still work" [1]. Still store the real group ID; it documents which team owns the plan.
- **Premium plans need another route.** If your team uses premium plans, this connector can't reach them [1].

## Design before you build

The video's best advice comes early: think first, then choose tools. Write a one-page design before you open Copilot Studio:

- **Scope:** which plan (group ID and plan ID), which buckets, who uses the agent.
- **Jobs:** create, list, update. Nothing else.
- **Never:** delete tasks, move tasks to other plans, assign people outside the group.
- **Defaults:** bucket "To do" unless the user names another; due dates in the user's time zone; tasks unassigned unless named.
- **Confirmation:** updates that change several tasks at once need a yes from the user.
- **Owner:** who maintains the agent, who pays for its credits, when it is reviewed.

Store the group ID and plan ID in environment variables inside the agent's solution. Microsoft's ALM guidance recommends environment variables "for environment-specific settings" [12]. That way, the test plan and the production plan can differ without editing the agent. The previous unit shows how to [ship that solution with GitHub Actions](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).

## Build the Copilot Studio Planner agent step by step

You need a license that lets you build agents: a Copilot Studio user license (which requires a tenant prepaid Copilot Credit pack), the Copilot Studio authors role, a Microsoft 365 Copilot license (which covers agents for the Microsoft Copilot harness) or a trial. With a trial you can build and test but not publish [13]. The cost figures below assume the standard harness; the licensed-user exemption doesn't apply to agents on the Microsoft Copilot harness [8].

### Step 1: Create the agent in a solution

Create the agent in a development environment and make sure it lands in your custom solution [12]. Give it a name that says what it does, such as "Campaign Tasks." Turn on generative orchestration; the tool settings below assume it.

### Step 2: Write short instructions

Microsoft's guidance is to keep instructions "as simple and as short as possible" and to use them for hints "where the right tool or knowledge source might be ambiguous" [6]. You "don't need to define the available tools or knowledge sources in the instructions" [6]. An example that follows those rules:

```
You help the marketing team manage tasks in the Campaigns plan.
1. When the user asks to create tasks, create one task per item.
2. Use the bucket "To do" unless the user names another bucket.
3. Before you update a task, find it with /List tasks and confirm the match if more than one task fits.
4. State due dates back to the user as a weekday and date.
5. Never delete tasks or change tasks in other plans. If asked, explain that this agent can't do it.
```

When you reference a tool, use its exact name; "slight differences in naming can negatively affect results" [6]. Type `/` in the instructions to insert the tool [6].

### Step 3: Add the Create a task tool

1. Open the agent, go to **Tools** and select **Add a tool** [5].
2. Search for Planner and select **Create a task** (the version without a tag) [1][5].
3. Create or select your Planner connection.
4. Set the **Name** to "Create Planner task" and the **Description** to say what and when: "Creates a new task in the Campaigns plan. Use it once for each task the user asks to create."
5. Set the group ID and plan ID inputs to **Custom value** so the agent never asks for them, and point them at your environment variables or fixed values [5]. Do the same for **Bucket Id** with the ID of "To do": the input expects a bucket ID, not a bucket name [1]. If users may name other buckets, add **List buckets** as a tool so the agent can look up the ID.
6. Leave title, due date and assignee on **Dynamically fill with AI**. **Assigned User Ids** takes "Semi-colon separated ids or email addresses" [1], so a first name alone fails. Say in the input description that the agent must ask for an email address. By default "your agent tries to find each value in the conversation... If it can't find the value, it asks the user" [5].
7. Under **Customize**, give each AI-filled input a clear description, for example "Due date of the task. Convert relative dates such as next Friday into a date."

### Step 4: Add the List tasks tool

Add **List tasks** the same way, with fixed group and plan IDs. The description does the routing work: "Lists the tasks in the Campaigns plan. Use it to answer questions about open tasks and to find a task before updating it." Microsoft suggests the description can also say what not to do: "Use the description to indicate what *not* to do if you see the agent calling them at the wrong time" [6].

### Step 5: Add the Update a task tool

Add **Update a task**. Only the task ID is required [1]. The agent gets it from an earlier List tasks call; the video shows the agent matching the title from the list and converting "next Wednesday" into the date format Planner needs.

Turn on **Ask the end user before running** for this tool. The setting "asks the user to confirm before the tool runs" and is off by default [5]. For a create tool, confirmation often feels slow; for updates it prevents silent mistakes.

### Step 6: Check authentication

Each tool "runs the tool with the user's credentials (End user, the default) or the maker's credentials (Maker-provided)" [5]. Keep **End user**. "End user credentials: Users only get data they're allowed to see" [5]. With maker-provided credentials, every user would act in Planner with your rights, which is rarely what you want for a team plan.

The video notes that each user confirms the connection the first time a tool runs in Microsoft 365. That is the end-user connection being created, and it matches the connector's rule that the connection is not shareable [1].

### Instructions versus tool descriptions

The video makes the key distinction: instructions say when and why, tools say how. Microsoft's guidance is the same: "the name and description must be accurate and specific, because the agent uses these fields to determine what to call" [6]. If the agent keeps choosing the wrong tool, fix the tool description first, then the instructions. Keep the toolset small. An agent can have up to 128 tools, but Microsoft recommends 25 to 30 for the best results [5]. A Planner agent with three to five tools is well inside that.

## Test before you publish

Test in the test pane first, then as a normal user in Teams. Test pane activity doesn't show up on the agent's Monitor page, so real-channel tests also give you your first analytics [11].

| Test | Prompt | Expected result |
|---|---|---|
| Single create | "Add a task to review the banner, due Friday" | One task, bucket "To do," correct date |
| Multi-item create | "Create three tasks: review designs, update pricing, prepare the demo" | Three Create calls; the video shows the model splitting the request on its own |
| Chained request | "List my open tasks and move them all to Friday" | List, then confirmation, then updates |
| Ambiguous update | "Mark the review task as done" with two review tasks | Agent asks which one |
| Wrong bucket | "Put it in the Ideas bucket" when no such bucket exists | Clear error or a question, no silent default |
| Assignee by first name | "Assign it to Anna" | Agent asks for Anna's email address |
| Outside scope | "Delete the old tasks" | Polite refusal, as instructed |
| Past date | "Due last Monday" | Agent questions the date |
| No access | A user outside the group asks to create a task | No task; the end-user connection has no rights |

Record each result. When a test fails, change one thing (a tool description, an input description or one instruction line) and run the full list again.

## Publish to Teams and Microsoft 365 Copilot

1. Publish the agent at least once; users can't interact with it in Teams or Microsoft 365 before that [7].
2. Select **Channels**, then the **Microsoft 365 and Microsoft Teams** tile [7].
3. Keep **Make agent available in Microsoft Copilot** selected; otherwise "your agent is only available in Teams" [7].
4. Select **Add channel**, then **Edit details** for icon, color and descriptions [7].
5. Select **See agent in Teams** and add it for yourself first [7].
6. Under **Availability options**, choose **Show to my teammates and shared users** for a team agent. **Show to everyone in my org** submits the agent to the org catalog and needs admin approval in the Teams admin center [7].

Limits to know as of December 2026 [7]:

- Teams applies rate limiting to agents, so keep responses short.
- In group chats and channels, agents can't use knowledge sources that need end-user authentication; they are supported only in one-to-one chats. A Planner agent without such knowledge is less affected, but test it where your team will use it.
- In Microsoft Copilot, the Conversation Start topic isn't supported, and Adaptive Cards with `Action.Execute` aren't supported.
- If Teams keeps using an older version after you republish, turn the channel off and on and republish.

Remember that channels and sharing don't travel in a solution. After you deploy to production with the pipeline from unit 19, configure the channel there again [12].

## Monitor and maintain

Open the agent and select **Monitor** on the top menu bar [11]. The video calls this the analytics view; the current name is Monitor. It shows sessions, outcomes, tool and knowledge use, and cost consumption [11]. Plan around its timing as of December 2026 [11]:

- General metrics, including tools, refresh within up to two hours; cost consumption within a few hours.
- Monitor data is kept up to 360 days; session details and transcripts for the last 28 days.
- Active user counts require an agent that requires authentication.

When a tool fails repeatedly, the cause is usually an expired or missing user connection or a changed plan. The video recommends a simple register: agent name, connector, authentication owner and date of last publish. That is cheap and worth doing.

## Cost and limits (as of December 2026)

### What a Planner agent costs

The rate table counts each tool call as an agent action at 5 Copilot Credits [8]. Generative answers from knowledge cost 2 credits each [8]. Agent actions are not charged when the user has a Microsoft 365 Copilot license and the agent operates under that user's authenticated identity [8]. Generative answers are the exception: they are charged even for licensed users unless the agent was built in Agent Builder and doesn't use tenant graph grounding [8]. Credits cost $200 per month for a pack of 25,000 or $0.01 each on pay-as-you-go, and unused pack credits don't roll over [9].

**Example estimate:** 25 users without Copilot licenses each make 3 requests per working day, and each request averages 2 tool calls (for example List, then Update).

- Requests per month: 25 × 3 × 21 = 1,575
- Tool calls: 1,575 × 2 = 3,150 agent actions
- Credits: 3,150 × 5 = 15,750 Copilot Credits
- Cost: about $157.50 on pay-as-you-go, or within one $200 pack of 25,000 credits [8][9]

With Microsoft 365 Copilot licenses, the same 25 users' tool calls would cost nothing in credits, within fair usage limits; generative answers would still be billed [8]. Measure real usage on the Monitor page after two weeks and adjust [11].

### Limits worth knowing

- **Connector throttling:** 100 calls per connection per 60 seconds [1]. Each user has their own connection, so one person rarely hits it. An autonomous trigger that reacts to every task change in a busy plan could; see the unit on [autonomous agents](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-autonomous-agents/).
- **Environment rate limits:** generative AI requests are limited per environment, for example 50 requests per minute for 1 to 10 prepaid packs and 100 per minute for pay-as-you-go environments [10].
- **Connector payload:** 5 MB in public cloud plans [10].
- **Context:** "The combined content of a message, tool responses, and conversation history must fit within the selected model's context window" [10]. Keep requests focused.

### What the video says about limits, checked

- **"About 10 Copilot sessions per user every 24 hours" in Teams environments:** confirmed for the Teams plan included with select Microsoft 365 subscriptions: "a service limit of 10 sessions per user every 24 hours across all agents in a tenant is enforced" [10]. The quotas page lists it under the Teams plan, not under standard Copilot Studio subscriptions.
- **"Copilot's context window can handle about 3,000 words":** not supported by the documentation checked. The limit depends on the selected model [10].
- **"Developer tenants often lack semantic index features":** not confirmed in the documentation checked. Test grounding in the tenant where the agent will run.

## Worked example 1: the campaign task agent

**Situation:** a marketing team of 12 runs all campaigns in one basic plan. Four people have Microsoft 365 Copilot licenses, eight don't.

1. **Design:** one plan, buckets "To do," "In progress," "Review." Never delete. Updates need confirmation.
2. **Build:** three tools as above. Group and plan IDs in environment variables [12]. End-user authentication [5].
3. **Test:** the nine tests from the matrix. Two failures in round one: the agent picked List instead of Update for "mark it done." Fix: the Update description now starts with "Use this to change a task's progress, dates or title."
4. **Publish:** Teams and Microsoft 365 Copilot channel, shown to teammates and shared users [7].
5. **Cost:** the eight unlicensed users make about 500 tool calls a month, about 2,500 credits or $25 pay-as-you-go [8][9]. The four licensed users add no tool call charges [8].

## Worked example 2: meeting notes to tasks with a flow behind the agent

**Situation:** after each weekly meeting, a team lead wants to paste the action items and have one task per person.

The video recommends: "think in Copilot, execute in Automate." The agent collects the items and the people in conversation. A flow then loops through them and creates one task each. In Copilot Studio that flow is an agent flow added as a tool [5]. Whether that loop runs cheaper as an agent flow or as a Power Automate cloud flow depends on your licenses; the unit on [agent flows or Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/) gives the comparison. For ten action items a week, both options are small.

Add an Adaptive Card summary at the end so the lead sees every created task with its owner and date. The unit on [Adaptive Cards in flows](https://www.m365.fm/learn/course/power-platform-advanced/adaptive-cards-power-automate/) shows how. Note that Adaptive Cards with `Action.Execute` aren't supported in Microsoft Copilot, so use cards without it in that channel [7].

## Common mistakes

| Mistake | Better approach |
|---|---|
| Building for a premium plan | The connector supports basic plans only [1] |
| Selecting a deprecated action | Choose the action without the [DEPRECATED] tag [1] |
| Empty tool descriptions | Say what the tool does and when to use it [5][6] |
| Listing every tool in the instructions | Instructions only for ambiguity, rules and format [6] |
| Maker-provided credentials on a team plan | End-user credentials [5] |
| Adding the delete action "just in case" | Leave it out; send users to Planner for deletes |
| Hard-coded plan IDs | Environment variables in the solution [12] |
| Testing only in the test pane | Test in Teams as a normal user; check Monitor [11] |
| Budgeting without a usage estimate | Count tool calls × 5 credits for unlicensed users [8] |

## FAQ

### Can Copilot Studio create Planner tasks?

Yes. Add the Planner connector's **Create a task** action as a tool. It needs a group ID, a plan ID and a title; bucket, dates and assignments are optional [1][5].

### Does the Planner connector work with premium plans?

No. "The Planner connector currently supports basic plans only" [1]. The built-in Planner Agent doesn't support premium plans either [3].

### What is the difference between Planner Agent and a Copilot Studio agent?

Planner Agent is Microsoft's built-in agent in Copilot for users with a Microsoft Copilot license [4]. A Copilot Studio agent is one you build with your own rules, tools and audience, and it can serve users without Copilot licenses for Copilot Credits [8].

### How much does a Planner agent cost in Copilot Credits?

Each tool call is an agent action at 5 Copilot Credits, and generative answers cost 2. Tool calls by Microsoft 365 Copilot licensed users under their own identity are not charged; generative answers in a Copilot Studio agent still are (as of December 2026) [8].

### Why does my agent call the wrong Planner action?

Usually the tool descriptions are vague. The agent chooses tools by name and description, so make each one specific and say when to use it [5][6].

### Can the agent delete Planner tasks?

The connector has a "Delete a task (Preview)" action [1]. We recommend leaving it out and sending deletions to Planner itself, as Microsoft's own Planner Agent does [3].

### Do users need their own Planner connection?

Yes. The Planner connection is not shareable, and with end-user authentication each user signs in once when a tool first runs [1][5].

## Conclusion: from course to production

The Planner agent is small, but it uses almost everything in this course: a solution and environment variables, a connector with clear limits, tools with good descriptions, end-user authentication, publishing to Teams and Microsoft 365 Copilot, cost in Copilot Credits and a review plan. If you can ship this agent cleanly, you can ship larger ones.

Before you put it in front of a team, run this final checklist:

- [ ] Basic plan, not premium [1]
- [ ] Group and plan IDs in environment variables [12]
- [ ] Three to five tools, non-deprecated, no delete tool [1]
- [ ] Every tool has a name and description that say when to use it [5]
- [ ] End-user authentication; confirmation on updates [5]
- [ ] Test matrix passed in Teams as a normal user
- [ ] Channel and sharing configured in production [7][12]
- [ ] Owner, cost estimate and review date documented

Your next steps:

1. Check whether the built-in Planner Agent already covers your users [2][4].
2. If not, build the three-tool agent in a development environment and run the test matrix.
3. Ship it with the pipeline from the [ALM unit](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).
4. Review the Monitor page after two weeks.
5. Take the final test on the **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)** course page to earn your certificate from M365.FM.

More on the topic: [Microsoft Planner](https://www.m365.fm/entity/microsoft-planner/) and [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) in our glossary, and our posts on [Planner updates in 2026 and the Planner Agent](https://www.m365.fm/community/u/mirko-p/blog/microsoft-planner-updates-2026-timeline-capacity-and-planner-agent/) and [Planner premium plans](https://www.m365.fm/community/u/mirko-p/blog/planner-premium-plans-dependencies-resources-limits/). If you need a refresher on agent basics, revisit the unit on [Copilot Studio topics and variables](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-topics-and-variables/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. On m365.fm he publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026 (S). Dates are the "last updated" dates shown on the pages or in their metadata.

1. Planner connector reference (no date shown). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/planner/ (S)
2. What can you do with Planner Agent in Copilot? (last updated December 1, 2026). Microsoft Support. https://support.microsoft.com/en-us/planner/what-can-you-do-with-planner-agent-in-copilot (S)
3. Planner Agent: Frequently Asked Questions (limitations). Microsoft Support. https://support.microsoft.com/planner/planner-agent-limitation (S)
4. How to access Planner Agent in Copilot? (last updated November 19, 2026). Microsoft Support. https://support.microsoft.com/lt-LT/Planner/how-to-access-planner-agent-in-copilot (S)
5. Add tools to custom agents (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent (S)
6. Configure high-quality instructions for generative orchestration (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-mode-guidance (S)
7. Connect and configure an agent for Teams and Microsoft 365 (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams (S)
8. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
9. Microsoft Copilot Studio licensing guidance (no date shown). Microsoft. https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio (S)
10. Quotas and limits (Copilot Studio; last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas (S)
11. Key concepts: Analytics in Copilot Studio (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/analytics-overview (S)
12. Establish an application lifecycle management strategy (Copilot Studio guidance; last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/guidance/alm (S)
13. Licensing for agents powered by the standard harness (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/billing-licensing (S)

# Editorial notes

**Course context:** Unit 20 of 20 (final unit) of "Power Platform Advanced" (`power-platform-advanced`, slug `planner-automation-agent`, video 13wP7hn5UOc, embedded by the site before the first H2). Main keyword "Copilot Studio Planner agent". No next unit; the conclusion points to the final test. Linked units: 19 (previous), 18, 17, 13, 10. No exam codes.

**Video flags (13wP7hn5UOc):** "analysis view" is now the Monitor page [11]. "About 10 sessions per user per 24 hours" is confirmed for the Teams plan [10], but the video frames it as a limit of Teams environments "unless you have a full enterprise tenant"; the article states the documented scope. "Context window of about 3,000 words" and "developer tenants lack semantic index features" are not confirmed and are flagged as such.

**Assumptions:** Cost examples are our calculations with the rates in [8] and prices in [9]; they count agent actions only. Whether orchestration steps besides tool calls add billable events is not broken down on [8]. Using environment variables as Custom value inputs is the ALM recommendation [12]; the exact picker path was not verified on [5].

**Internal links (verified against repo data, not live HTTP):** course page (3x), unit articles 19 (2x), 18, 17, 10, 13; entities microsoft-planner, copilot-credits, mirko-peters (data/entities.json); blog keys microsoft-planner-updates-2026-timeline-capacity-and-planner-agent and planner-premium-plans-dependencies-resources-limits (data/sidebar_related.json).

## Review log

### Round 1: draft 2026-12-04

- Draft written December 4, 2026 from the unit 20 section of copilot-studio-guide.md, `data/video_seo/en.json.gz` and the German transcript of 13wP7hn5UOc, and 13 Microsoft sources opened today with WebFetch.
- Style: plain US English, no em dashes, volatile facts dated "as of December 2026".
- Word count (`wc -w`, H1 through conclusion): 4179.
- Pending reviews: fact checker, SME (Copilot Studio maker).

### Round A: fact check 2026-12-04

- Re-opened all sources except [2] today. Confirmed: basic plans only, required fields, preview and deprecated actions, throttling, trigger polling, non-shareable connection, group ID note [1]; Planner Agent limits and license [3][4]; tool limits, input, confirmation and authentication quotes [5]; instruction guidance quotes [6]; Teams channel steps and limits [7]; rates [8]; prices [9]; quotas incl. 10 sessions per user per 24 hours on the Teams plan, 5 MB payload [10]; Monitor timing and retention [11]; ALM guidance [12]; build licenses [13].
- Fixed: the article said all usage is free for Microsoft 365 Copilot licensed users. [8] says generative answers are charged unless the agent was built in Agent Builder without tenant graph grounding, and the exemption doesn't apply on the Microsoft Copilot harness. Corrected in the key takeaways, cost section, worked example 1 and FAQ. Clarified that a Microsoft 365 Copilot license lets makers build agents for the Microsoft Copilot harness [13], and the Planner Agent's supported plan types [3].

### Round B: critic/SEO/expert 2026-12-04

- Expert fix: the build steps let AI fill the bucket and assignee from names. The connector [1] (re-opened today) takes a **Bucket Id** and "Semi-colon separated ids or email addresses" for assignees. Step 3 now fixes the default bucket ID, suggests a List buckets tool for other buckets, and asks for email addresses; a test row for assignee by first name added (worked example now says nine tests).
- SEO: meta title 52, description 146 characters; keyword in H1, short answer and FAQ; FAQ 7; course page 2x plus final-test link; prev link (unit 19) correct, no next unit (final unit).

