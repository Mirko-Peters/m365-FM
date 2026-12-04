# SEO metadata

| Field | Value |
|---|---|
| Meta title | How to Use Copilot Cowork: Skills, Schedules, Approvals (55 characters) |
| Meta description | Use Copilot Cowork in daily work: write goals that finish, build custom skills, schedule and trigger tasks, review approvals and run a 30-day pilot. (148 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/ |
| Main keyword | how to use Copilot Cowork |
| Search intent | Practical how-to: people who have Cowork (or are about to get it) want to know how to run real tasks with it, from the first goal to recurring and event-driven tasks, custom skills and safe approvals. Secondary: what happens behind the scenes (Work IQ) and how to measure whether it helps |
| Secondary keywords | Copilot Cowork custom skills, SKILL.md Cowork, Cowork scheduled prompts, Cowork event-driven tasks, Cowork approvals, Cowork Automations page, Cowork best practices, Work IQ, Cowork limits, Cowork pilot |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,538 (`wc -w`, H1 to end of conclusion, after round B) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "how to use Copilot Cowork in practice tips skills scheduled tasks". The top results are Microsoft's own pages plus a few third-party guides. The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| learn.microsoft.com "Use Copilot Cowork" (last updated November 25, 2026) | Complete reference: skills, custom skills, schedules, event-driven triggers, approvals, pause and cancel, limits | Reference, not a workflow. No guidance on how to write a goal, which tasks fit, how to review an approval or how to pilot |
| learn.microsoft.com "Best practices for Copilot Cowork" (October 21, 2026) | Four short tips and a troubleshooting table | About 300 words; no examples beyond one prompt |
| datacamp.com "Microsoft Copilot Cowork" (June 10, 2026, about 3,500 words) | Skills, approvals, use cases by role, governance, prompt templates | Written for the Frontier preview: says 13 skills, five scheduled prompts, no separate price. All three are outdated as of December 2026 (15 skills, 25 scheduled prompts, usage billing in Copilot Credits). No event-driven triggers, no custom skill format |
| adoption.microsoft.com Cowork track for IT admins | Plan, implement, adopt, manage; budgets and pilot groups | Admin view only; no user-side task design |

**Gaps this article fills:** one practical path from the first Cowork task to recurring and event-driven automations, a work-order template for goals, the `SKILL.md` format with limits and the Skill Report, every approval option and when to use it, a review checklist, monitoring and recovery, the Work IQ layer behind Cowork, two worked examples and a 30-day pilot with three metrics. The difference between Chat, Cowork and Autopilot and the billing model are covered in unit 2 and only summarized here.

---

# How to Use Copilot Cowork in Practice: Goals, Skills, Schedules and Approvals

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** To use Copilot Cowork, open Microsoft Copilot, switch to Cowork and describe a goal with its sources, output and approval rule, not a single question [1][3]. Cowork breaks the goal into steps, loads skills such as Word, Excel or Email, works with your permissions and asks before it sends, posts or schedules anything [3][4]. For repeated work, save the goal as a scheduled prompt or an event-driven task, or package it as a custom skill in a `SKILL.md` file [1].

> **Key takeaways**
> - Write a Cowork goal like a work order: outcome, sources, output and location, timing, and what needs your approval.
> - Cowork has 15 built-in skills and up to 50 custom skills per user. Custom skills are `SKILL.md` files in your OneDrive under `/Documents/Cowork/skills/` [1].
> - You can schedule up to 25 prompts and set tasks that start when an email or Teams message arrives. Event-driven tasks default to draft-and-approve [1].
> - Approvals are your main control. "Approve All" and "don't ask again" are convenient, and they remove checks. Review and revoke them in the **Permissions** section of the side panel [1].
> - Behind Cowork sits Work IQ, the layer that connects mail, meetings, files, chats and calendar while respecting permissions [3][6]. Messy content gives messy results.
> - Cowork needs a Microsoft 365 Copilot license plus usage-based Copilot Credits, and it is off until an admin enables it (as of December 2026) [5].

> **About this unit:** This is unit 15 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how to run real work with Cowork: goals, custom skills, schedules, triggers and approvals. The previous unit shows how to [automate reports and tasks](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/). The next unit covers [context engineering and MCP](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-context-engineering-mcp/).

## Before your first task: a five-minute check

Unit 2, [Copilot vs Cowork vs Autopilot](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-autopilot-explained/), explains what Cowork is and how it differs from Chat. This unit assumes you have decided a task belongs in Cowork and want it to run well. Check five things first.

1. **Access.** Cowork needs the Microsoft 365 Copilot user license and usage-based billing in Copilot Credits. "Cowork is off by default", and admins choose who gets it [5]. If you do not see Cowork, ask your admin whether you are in a spending policy that includes Cowork. That membership decides access, not the size of your credit limit [4].
2. **Where your files live.** Cowork can edit Office files in place in OneDrive or SharePoint, with version history intact [1]. A file on your desktop is only an upload.
3. **What it can see.** "Cowork inherits your permissions, so it can access only the files and emails you can already access" [4]. If you cannot open the tracker, neither can Cowork.
4. **Web search.** Cowork has no web search toggle for users. If your admin disables web search for Copilot work mode, web search in Cowork is off too [9].
5. **Labels and DLP.** A Purview DLP policy can keep labeled files and emails out of Cowork's answers. The item can still appear in citations, but Cowork does not use its content [8].

One detail matters for European tenants: "If your organization is within the EU Data Boundary, only GPT models are supported" [4]. Microsoft's launch post says Cowork runs on Anthropic models at general availability [5]. The model you get therefore depends on where your tenant sits.

## How a Cowork task runs

Microsoft's training module describes "a consistent rhythm" [3]. Knowing it helps you read what is on screen.

| Phase | What you see | What to do |
|---|---|---|
| Goal | You type, speak or pick a suggested prompt such as **Prep for a meeting** or **Organize my week** [1] | Be specific; attach work context with **Add attachments** > **Add work context** [1] |
| Plan | A thinking indicator; Cowork "breaks it into steps" [3] | Read the first steps. If the plan is wrong, stop early |
| Skills | Messages such as "Preparing to compose emails"; active skills in the side panel [3] | Check that the right skills load (Excel for a tracker, not Word) |
| Work | Step-by-step updates and a progress bar in the side panel [1] | Leave it running. New messages queue and run in order [1] |
| Approval | A card with an action button such as **Send** or **Post** [1] | Review before you approve (see the checklist below) |
| Result | Files in the side panel's **Output folder** and in your OneDrive **Cowork** folder [1] | Open, check, edit, then share |

To refer to earlier work, type `/` and select **Copilot**. The reference adds context; "it doesn't reopen the earlier chat or task" [1]. Recent tasks sit on the Cowork home page, and **My tasks** can be filtered by **Needs your input**, **In progress**, **Complete**, **Automations** and **Unread** [1].

Microsoft sums up the division of labor in one line: "Cowork carries out the work; you make the decisions" [3].

## The architecture behind Cowork: Work IQ

The first video of this unit says Cowork is built on Work IQ. Microsoft's training module confirms it: Cowork uses Work IQ, "the intelligence layer behind Microsoft Copilot," which "connects data from your emails, meetings, files, chats, and calendar" and "reasons across your work environment to find what's relevant, while respecting your organization's permissions and security boundaries" [3]. Microsoft's Work IQ overview adds that its context also covers Dynamics 365 and Power Platform data and "connected enterprise systems via Copilot Connectors", and that "actions are user scoped" [6].

The practical consequence: Cowork is only as good as what Work IQ finds. The second video of this unit, recorded as an architecture talk, names three ways that goes wrong:

- **Context collapse.** The same topic lives in a Teams chat, a Loop page and a SharePoint policy that disagree. Ask twice, get two answers.
- **Wrongly scoped policy.** Labels on every folder make Copilot blind; old "anyone" links make it see too much.
- **Orphaned knowledge.** A 2022 strategy on a busy site looks as relevant as yesterday's notes.

Microsoft's own application card supports the caution: Copilot "may include information in its response that isn't present in its input sources" [10].

The video's answer is a "decision grid" with four layers: signals (mail, meetings, data streams), context (curated libraries and connectors), the decision node (Copilot applying your rules) and the action (a traceable output). This is the presenter's model, not a Microsoft framework. It still gives a useful order of work for any Cowork task that matters: pick reliable sources, fence them in, write the rule, check the output. Unit 16, [Context engineering and MCP](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-context-engineering-mcp/), turns this into a layer model for agents you build yourself.

**What the videos say that is outdated:**

- The Cowork video lists 13 skills and says you need Frontier early access. As of December 2026 Cowork is generally available and Microsoft lists 15 built-in skills [1][5].
- The architecture video says "Graph connectors". Microsoft now calls them Copilot connectors [11].
- The architecture video promises a 20 to 40 percent cut in decision time. That figure has no published source; treat it as a hope, not a benchmark.

## Write a Cowork goal that finishes

A Chat prompt asks a question. A Cowork goal hands over a job. Microsoft's best-practice page gives the basic rule with an example: "Email Sarah about the Q2 review tomorrow at 2pm" works better than "Send that email" [2]. For multi-step work, use a work order with six parts.

| Part | Question it answers | Example |
|---|---|---|
| Outcome | What is done when the task is done? | "A one-page status summary and an updated tracker" |
| Sources | Where should Cowork look, and where not? | "Emails and Teams messages from the Contoso channel this week; ignore the 2025 folder" |
| Output and location | Which format, which file, where? | "Update Contoso_Status.xlsx in the account library; Word summary in the same structure as last week" |
| Timing | When, and by when? | "Every Friday at 2 pm" |
| Approval rule | What must wait for you? | "Ask me before sending anything outside the company" |
| Stop condition | When should it stop and ask? | "If a figure differs from the tracker by more than 10 percent, stop and list it" |

A full goal then reads like this:

> "Every Friday at 2 pm: collect this week's emails and Teams messages about the Contoso account from the Contoso channel. Update the tracker Contoso_Status.xlsx in the account SharePoint library. Draft a one-page Word summary in the same structure as last week's. Propose a 30-minute review slot with the customer contact next week. If any revenue figure differs from the tracker, stop and list the difference. Ask me before sending anything."

Three more habits from Microsoft's guidance [2]:

- **Plan for complexity.** Decks, research across mail and Teams, and large meetings take longer. Give them time.
- **Do not retry too early.** "Retry only if progress stops for 60 or more seconds."
- **Ask for missing output.** If a file does not appear, ask "Where's my file?" and Cowork locates it again.

**Good fits and poor fits**

| Good Cowork fit | Poor Cowork fit |
|---|---|
| Weekly status package from known sources | A decision that needs judgment you cannot check |
| Meeting preparation from mail, calendar and files | Mass emails to external recipients |
| Daily briefing from mail and calendar | Personnel matters |
| First draft of an RFP answer from previous answers | Work whose output you cannot verify in a few minutes |

## Built-in skills: what Cowork brings to the job

Skills are "built-in capabilities that help it complete parts of the task" [3]. Microsoft Learn lists 15 as of December 2026 [1]:

| Group | Skills | Typical use |
|---|---|---|
| Documents | Word, Excel, PowerPoint, PDF, OneNote & Notebooks | Draft a report, update a tracker, build a deck, read a contract |
| Communication | Email, Communications, Adaptive Cards | Draft and send mail, post updates, show structured cards |
| Time | Scheduling, Calendar Management, Meetings, Daily Briefing | Find slots, reorganize a week, prepare a meeting, morning summary |
| Research | Enterprise Search, Deep Research | Find internal sources, compile a longer analysis |
| Building | App | Build a small app (documented for worldwide tenants; check the GCC page) [1] |

You do not call skills by name. Cowork picks them based on "your request, your available Microsoft 365 context, and the capabilities enabled in your environment" [3]. Watch the side panel: if the wrong skill loads, your goal was probably unclear about the output.

Cowork can also complete web tasks "in Microsoft Edge on your device, using the sites you're already signed in to", where your tenant and Edge settings allow it [4].

## Custom skills: package a task you repeat

When you type the same long instructions every week, turn them into a custom skill. A skill is a Markdown file called `SKILL.md` with a name and a description at the top, followed by instructions [1].

**Three ways to create one** [1]:

1. **New skill page:** **Plugins** > **Add** > **New skill**. Cowork drafts the `SKILL.md`; **Save** stores it in `/Documents/Cowork/skills/` in your OneDrive.
2. **In chat:** ask Cowork to help you create a skill. It saves the file to your OneDrive.
3. **By hand:** create `/Documents/Cowork/skills/<skill-name>/SKILL.md` in OneDrive.

Microsoft's own example looks like this [1]:

```yaml
---
name: Weekly Report
description: Generates a weekly status report from my recent emails and calendar.
---

Gather my sent emails and calendar events from the past week, then create
a summary document organized by project.
```

**Make the description do the work.** Cowork discovers custom skills "automatically at the start of each session" [1]. The description decides when a skill fits, so say when to use it and when not.

**Use the Skill Report.** Cowork can evaluate a skill and returns a score from 0 to 100 across four dimensions of 25 points each: trigger clarity, instruction specificity, scope boundaries and robustness. Bands: Excellent (85+), Good (70 to 84), Needs work (50 to 69), Poor (below 50) [1]. Aim for Good before you rely on a skill.

**Limits as of December 2026** [1]:

- Up to 50 custom skills per user.
- Each `SKILL.md` up to 1 MB.
- Up to 20 companion files per skill (reference documents, scripts), 10 MB in total.
- Custom skills are not supported in Cowork on mobile.

You can also upload `.md`, `.zip` or `.skill` files. Microsoft's warning is short: "Only upload skills from sources you trust" [1]. A skill is a set of instructions that runs with your permissions. A skill from a stranger is a stranger's instructions.

## Schedules and event-driven tasks

Two kinds of automation turn a one-off task into a routine. Unit 14, [Automate reports and tasks](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/), compares them with scheduled prompts in Chat, the Planner Agent and agent flows. Here is how they work in Cowork.

### Scheduled prompts

1. Say the timing in the goal, for example "Send me a daily briefing every morning at 9 AM" [1]. Microsoft's tip: "just say 'do this every morning,' and Cowork sets it up automatically" [2].
2. Open **Automations** in the left navigation. The **Runs** tab shows past runs; **Manage schedules** shows schedules. You can also select **Create** there [1].
3. Activate the draft with **Activate and run now** (recommended for the first run, so you see the result while you still remember the goal) or **Activate** (first run at the next scheduled time) [1].

You can have up to 25 scheduled prompts [1].

### Event-driven tasks

These run "when something happens." Worldwide triggers as of December 2026 [1]:

- **When you receive an email**, for example "Whenever my manager emails me about the Contoso renewal, summarize it and draft a reply for my review."
- **When a Teams channel message arrives**, optionally only messages that mention you, for example "When I'm @mentioned in the Incident channel, email me a one-line summary."
- **When a Teams chat message arrives**, with the same mention filter.

Cowork shows a **Set up trigger?** card with **When**, **Run in** (new or current conversation) and **What it does**. Select **Set up** to arm it. Tasks appear on the Automations page as **Active**, **Draft** or **Paused** [1].

Three safety defaults matter [1][4]:

- "Event-driven tasks default to draft-and-approve."
- Cowork "applies rate limits so a task can't fire too often."
- Results go only to you "unless you approve otherwise."

In GCC, triggers are limited to mail and calendar, and "the schedule doesn't preauthorize actions" [1].

**A rule for triggers:** start with triggers that produce a summary for you, not a message to others. A trigger on a busy Teams channel can run many times a day, and each run uses credits [4].

## Approvals in practice

"Cowork asks for your permission before taking sensitive actions, like sending an email or posting a message in Teams" [1]. Scheduling a meeting or sharing a document typically pauses as well [3]. The card gives you four kinds of answers [1]:

| Option | What it does | When to use it |
|---|---|---|
| Action button (**Send**, **Post**, **Create**) | Approves this one action, once | Default choice |
| **More options** | Skips similar prompts for the rest of the conversation. For mail and Teams you can scope it to **Only to** a recipient, **Only to** a domain, or **Always allow** for the conversation. Other actions offer **Approve & don't ask again** | Internal, low-risk, repeated actions you have already checked once |
| **Approve All** | Approves every pending request, for example **Approve All (3)** | Only after you have opened each pending item |
| **Cancel** | Stops that action; Cowork "continues with the rest of the request" | Anything wrong or doubtful |

The "always allow" permission stays in the conversation. It "doesn't carry over to a new conversation" [3]. You can review and revoke your choices in the side panel's **Permissions** section [1].

**Review checklist before you approve**

- [ ] **Recipients:** the right people, no distribution list by accident, no external address you did not expect
- [ ] **Content:** facts checked against the source, numbers match, tone fits
- [ ] **Attachments:** right version, no internal notes, no labeled file going outside
- [ ] **Timing:** is now the right moment to send?
- [ ] **Reversibility:** if this is wrong, can you undo it?

Microsoft's own advice points the same way: review previews "for accuracy before you approve" [2].

**Note for admins:** the Purview DLP rule that keeps labeled files out of Cowork's answers applies, but "Blocking external email isn't yet supported for Cowork" as of December 2026 [8]. The human approval is the control for outgoing mail.

## Monitor, pause and recover

You do not have to watch Cowork work, but you can step in at any time [1][3]:

- **Pause (soft):** Cowork "finishes what it's currently doing, then pauses before starting the next step."
- **Pause (hard):** "Cowork pauses immediately, including mid-step."
- **Resume:** continues from where it stopped.
- **Cancel:** clears the current task.

If your connection drops, "Cowork automatically reconnects and picks up where it left off" [4].

| If you see | Try this [2] |
|---|---|
| "I couldn't access X" | The source was unavailable. Cowork says what it found and what it could not reach. Try again in a few minutes |
| A card or file is missing | Ask "Where's my file?" |
| No response at all | Refresh the session and submit again |

**Download All** zips up to 50 files and 500 MB from the output folder [1]. For anything you keep, prefer the OneDrive or SharePoint copy, because version history stays there [1].

## Worked example 1: the Friday account status package

**Situation.** Lena, an account manager, spends about two hours every Friday collecting updates on one customer, updating an Excel tracker, writing a summary and proposing a review call.

1. **Prepare.** She moves the tracker from her desktop into the account team's SharePoint library, so Cowork can edit it in place [1]. She archives last year's status files into a separate folder.
2. **First run, manual.** She writes the six-part goal from above and runs it once without a schedule. She watches the plan: the Excel, Word, Email and Scheduling skills load [3].
3. **Fix the goal.** The first summary mixes in a thread about another customer. She adds "only the Contoso channel and emails from @contoso.com" to the sources.
4. **Approve.** Cowork proposes a meeting invitation. She checks the attendee list and approves once with the action button. She does not use **Approve All**.
5. **Schedule.** She adds "every Friday at 2 pm" and uses **Activate and run now** to test the scheduled version [1].
6. **Package.** After three good weeks she asks Cowork to turn the goal into a custom skill called "Account status" and runs the Skill Report. The first score is 62 (Needs work) because the description does not say when not to use it. She adds one line and gets into the Good band [1].

**Result after four weeks.** Lena reviews instead of assembling. She still edits every summary before it goes to the customer. The account team compares time, corrections per run and credit use from the usage report before they copy the skill.

## Worked example 2: an event-driven inbox for a team lead

**Situation.** Marco leads a support team. Escalations reach him by email from three customers and by @mention in an incident channel.

1. **Trigger 1:** "When I receive an email from @fabrikam.com with 'escalation' in the subject, summarize it in three lines and draft a reply for my review." Draft-and-approve is the default [1].
2. **Trigger 2:** "When I'm @mentioned in the Incident channel, email me a one-line summary." This sends mail only to Marco [1].
3. **No sending trigger.** Marco does not set any trigger that posts to the customer. Every reply passes through his approval card.
4. **Review after one week.** On the Automations page he sees that trigger 1 also fired on newsletters with "escalation" in the subject. He narrows it to two sender addresses.

**Lesson.** Event-driven tasks are powerful because they run without you. Start with triggers whose output lands with you, read the run history after a week, then narrow.

## Run a 30-day Cowork pilot

The architecture video in this unit proposes a 30-day test with three metrics. Combined with Microsoft's Cowork adoption track for admins [7], a pilot looks like this:

| Week | What happens | Who |
|---|---|---|
| 1 to 2 | Pick one frequent, messy workflow (a weekly status report, a supplier check). Measure today's time to done and how often people redo work. Clean up sources: archive duplicates, check sharing and labels [7] | Process owner, admin |
| 3 | Enable Cowork for a pilot security group with a spending policy, for example a monthly budget with an alert at 70 percent [7]. Write the goal, run it manually, then schedule it | Admin, pilot users |
| 4 | Compare with the baseline and decide | Process owner |

**Three metrics to track**

1. **Time to done:** from trigger to finished, approved output.
2. **Correction rate:** how many runs needed a human fix before approval. Your approval cards are the data source; count what you change.
3. **Exceptions:** "I couldn't access X" messages, missing files and blocked content. A high count points to a source or permission problem, not to Cowork.

Add credit cost per run from the usage reports. Microsoft's admin track suggests adding the Cost Management dashboard to the weekly IT review and auditing Cowork actions in Microsoft Purview [7]. Microsoft's launch post says Cowork outputs flow through existing controls such as the audit log and eDiscovery [5].

## Common mistakes

1. **Asking a question instead of giving a goal.** "What's up with Contoso?" is a Chat prompt. Cowork needs an outcome, sources and an output.
2. **Working from desktop files.** Cowork edits Office files in place only in OneDrive or SharePoint [1].
3. **Approve All without opening each item.** It approves every pending request at once [1].
4. **"Don't ask again" on outgoing mail.** You lose the check that DLP does not cover for Cowork yet [8].
5. **Triggers on noisy sources.** A broad channel trigger fires often and costs credits each time [4].
6. **Skills from unknown sources.** Microsoft says to upload only skills you trust [1].
7. **Retrying too fast.** Wait until progress has stopped for 60 seconds [2].
8. **Blaming the model for bad sources.** Duplicate and outdated files produce confident, wrong output [10].

## Limits and licensing as of December 2026

| Item | Value |
|---|---|
| Status | Generally available worldwide since June 16, 2026 [5] |
| License | Microsoft 365 Copilot user subscription license plus usage-based billing in Copilot Credits [5] |
| Credit price | Pay-as-you-go $0.01 per Copilot Credit; pre-purchase (P3) discount for committed volume [5] |
| What costs credits | Model responses, tool and skill calls, image generation, browser tasks [4] |
| Admin default | Off; spending limits at tenant, group and user level [5] |
| Message length | Up to 250,000 characters [1] |
| Scheduled prompts | Up to 25 [1] |
| Custom skills | Up to 50; `SKILL.md` up to 1 MB; 20 companion files, 10 MB per skill [1] |
| Custom skills on mobile | Not supported [1] |
| Download All | 50 files, 500 MB [1] |
| EU Data Boundary | Only GPT models supported [4] |
| GCC | Plan shown first, every scheduled action needs approval, triggers limited to mail and calendar [1] |

Billing details and the difference to Autopilot are in [unit 2](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-autopilot-explained/). These values change often; check the Microsoft pages before you plan a rollout.

## FAQ

### How do I start a task in Copilot Cowork?

Open Microsoft Copilot, switch to Cowork, then type or speak your goal or pick a suggested prompt such as **Prep for a meeting**. Press **Enter** or **Send**. Attach context with **Add attachments** if needed [1].

### How do I create a custom skill in Cowork?

Select **Plugins** > **Add** > **New skill**, ask Cowork in chat to create one, or create `/Documents/Cowork/skills/<skill-name>/SKILL.md` in your OneDrive by hand. The file needs a `name` and a `description` at the top [1].

### How many scheduled tasks can I have in Cowork?

Up to 25 scheduled prompts as of December 2026. You manage them on the **Automations** page under **Manage schedules** [1].

### Can Cowork run when I get an email?

Yes. Event-driven tasks can start when you receive an email, or when a Teams channel or chat message arrives, optionally only when you are mentioned. By default they prepare actions for your approval [1][4].

### Does Cowork send emails without asking?

Not by default. It asks before sensitive actions such as sending mail or posting in Teams. If you choose "always allow" or "don't ask again", it skips similar prompts for the rest of that conversation. Revoke those choices under **Permissions** [1][3].

### Where does Cowork save the files it creates?

In the side panel's **Output folder** and in the **Cowork** folder of your OneDrive. Office files that already live in OneDrive or SharePoint are edited in place [1].

### Why does Cowork say "I couldn't access" a file?

The source was unavailable or you lack permission. Cowork can only reach what you can open [4]. Try again in a few minutes; if it persists, check the file's sharing [2].

## Conclusion and next steps

Cowork pays off when you treat it as a colleague who needs a clear work order. Name the outcome, the sources, the output and what waits for you. Let the approval card be your quality gate, and move repeated goals into schedules, triggers and custom skills only after a few clean manual runs. When results disappoint, look at the sources before you rewrite the prompt.

**Next steps**

- [ ] Pick one weekly task and write it as a six-part goal
- [ ] Run it manually twice, then schedule it with **Activate and run now**
- [ ] Turn it into a custom skill and run the Skill Report
- [ ] Count corrections on your approval cards for four weeks
- [ ] Watch both videos of unit 15 on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/), keeping the outdated points above in mind
- [ ] Continue with unit 16, [Context engineering and MCP](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-context-engineering-mcp/), and see unit 18, [Control Copilot agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/), for governance

**Further reading on m365.fm:** [What Is Copilot Cowork?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-copilot-cowork-explained/) · Episodes: [Copilot Cowork simply explained](https://www.m365.fm/show/episodes/copilot-cowork-simply-explained/), [Beyond prompting: the Copilot coworker architecture](https://www.m365.fm/show/episodes/beyond-prompting-the-copilot-coworker-architecture-microsoft-isnt-talking-about/) · Glossary: [Copilot Cowork](https://www.m365.fm/entity/copilot-cowork/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), [Work IQ](https://www.m365.fm/entity/work-iq/), [Human in the loop](https://www.m365.fm/entity/human-in-the-loop/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened on December 4, 2026 and marked (S). "Last updated" dates are the ones shown on the pages at that time.

1. Use Copilot Cowork (last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/cowork/use-cowork (S)
2. Best practices for Copilot Cowork (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/cowork/best-practices (S)
3. Explore how Cowork works (training module "Get more done with Copilot Cowork", updated November 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/delegate-work-copilot-cowork/3-how-cowork-works (S)
4. Cowork common questions (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq (S)
5. Lamanna, C.: Copilot Cowork is now generally available (June 16, 2026). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
6. Work IQ overview (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/work-iq/ (S)
7. Cowork adoption journey for IT admins. Microsoft Adoption. https://www.adoption.microsoft.com/copilot/cowork/it-admin/ (S)
8. Learn about the Microsoft 365 Copilot policy location (DLP). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
9. Data, privacy, and security for web search in Microsoft Copilot and Copilot Chat (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/manage-public-web-access (S)
10. Application card: Microsoft Copilot (for organizations) (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-transparency-note (S)
11. Microsoft 365 Copilot connectors overview (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- Written from the unit 15 section of `grossartikel/microsoft-365-copilot-agents.md`, the English video summaries and the German transcripts of OI_087U4bOc and jhGmUFD5lQs. All cited facts re-opened on December 4, 2026.
- New against the big article: approval options (**More options** scoping, **Approve All**, **Permissions** section), Skill Report scoring, custom skill creation paths and upload formats, Automations page, pause and resume, Download All limits [1]; best-practice tips [2]; task rhythm and Work IQ description [3]; EU Data Boundary GPT-only note and credit consumers [4]; Cowork models at GA [5]; admin pilot details (70 percent alert, Purview audit) [7].
- Risk-level indicator: the "Use Copilot Cowork" page does not describe one on approval cards; this article does not mention one. Unit 2 cites it from the Cowork overview page, which still says so (checked in Round A).
- Videos: OI_087U4bOc says 13 skills and Frontier early access (outdated: GA, 15 skills). jhGmUFD5lQs says "Graph connectors" (now Copilot connectors) and claims a 20 to 40 percent cut in decision time (no source; flagged in the text). The video's statement that Cowork uses OpenAI and Anthropic models is not repeated; [5] says Anthropic models at GA and GPT 5.5 in Frontier, [4] says GPT only inside the EU Data Boundary.
- Kept out to avoid overlap: Chat vs Cowork vs Autopilot and billing mechanics (unit 2), comparison with scheduled prompts in Chat, Planner Agent and agent flows (unit 14), the four context layers and MCP (unit 16), agent governance (unit 18).
- Our recommendations without a Microsoft source: the six-part work order, the review checklist, the advice on triggers and on "Approve All", the three pilot metrics (adapted from the video), both worked examples (fictional people, illustrative Skill Report score).
- Volatile, recheck monthly: limits and skills [1], models and EU behavior [4][5], credit price [5], DLP gaps for Cowork [8].
- Word count H1 to end of conclusion (`wc -w`, excluding the "Further reading" line): 4525.

### Round A: fact check 2026-12-04

- Re-opened [1], [4], [5]. Confirmed: 15 skills, custom skill limits, creation paths and upload formats, Skill Report bands, 25 scheduled prompts, Automations page, Set up trigger? card, draft-and-approve, rate limits, approval options and Permissions section, Download All, 250,000 characters, GCC notes [1]; EU Data Boundary GPT only, spending policy access, credit consumers, Edge tasks, reconnect [4]; GA June 16, 2026, Anthropic models, $0.01 per credit, off by default [5].
- Corrected: event-driven triggers (Microsoft lists three: email, Teams channel message, Teams chat message, with an optional mention filter; @mentions is not a separate trigger), pause labels now "Pause (soft)" and "Pause (hard)", App skill softened to "documented for worldwide tenants".
- Risk-level indicator: not on the "Use Copilot Cowork" page, but the Cowork overview page (last updated November 18, 2026) still says approvals show "a risk level indicator for medium and high risk actions". Unit 2 cites that overview, so unit 2 was left unchanged.
- Word count H1 to end of conclusion: 4532.

### Round B: critic/SEO/expert 2026-12-04

- Overlap with unit 2 checked: concept (layers, what Cowork is) stays in unit 2; this unit stays hands-on (goals, skills, schedules, triggers, approvals, pilot). No cuts needed.
- Updated line set to "December 2026"; About box aligned to units 1 to 14 ("unit 15 of 20", prev unit 14, next unit 16 checked).
- Clarified the access sentence: membership in a spending policy that includes Cowork decides access, not the credit limit [4].
- Meta title 55, description 148 characters; FAQ 7; course page linked 2x.
- Word count (`wc -w`, H1 to end of conclusion): 4538.
