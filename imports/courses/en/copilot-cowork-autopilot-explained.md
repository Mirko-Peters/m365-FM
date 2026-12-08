# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot vs Cowork vs Autopilot: Which AI Layer Does What (56 characters) |
| Meta description | Copilot Chat answers, Cowork carries out multi-step tasks, Autopilot keeps working on its own. How the layers differ, what they need and what they cost. (152 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-autopilot-explained/ |
| Main keyword | Copilot vs Cowork vs Autopilot |
| Search intent | Informational with a decision at the end: people who see Chat, Cowork, Code and Autopilot (formerly Scout) in Microsoft Copilot want to know how the layers differ and which one to use for a given task. Secondary: what each layer needs and how it is billed |
| Secondary keywords | Copilot Cowork vs Copilot Chat, what is Copilot Autopilot, Microsoft Scout renamed Autopilot, Copilot Home, Copilot Code, Copilot Credits, usage-based billing Copilot, Cowork approval, Autopilot requirements |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4230 (`wc -w`, H1 to end of conclusion, after Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot vs Cowork vs Autopilot explained difference". The pages below were opened and read; thewindowsclub.com could not be fetched.

| Page | What it covers | Gaps |
|---|---|---|
| 2tolead.com "Microsoft Copilot Chat vs Cowork vs Code vs Autopilot" (October 2, 2026, about 1,700 words) | Clear framing by how much work you hand over, comparison table, task-to-tool table, six FAQs | Licensing only as "may vary"; credits not explained; no admin path; no description of the approval mechanism; no links to Microsoft sources |
| learn.microsoft.com training module "Choose the right AI tool for the job" | Official decision guide for Chat, agents and Cowork ("It's the same Copilot ... what changes is your role") | No Code and no Autopilot; no licensing, billing or admin enablement; no permissions or audit |
| alphr.com "Copilot vs Cowork vs Scout" (October 2026, about 750 words) | Short positioning, Copilot Credit price of $0.01, Cowork approvals | Still uses "Scout" in headings; no Autopilot requirements; Frontier not explained; one source link |

**Gaps this article fills:** all five parts of the new Copilot (Home, Chat, Cowork, Code, Autopilot) in one table, the three differences that matter (who starts the work, whose identity acts, how long it keeps going), the approval model of Cowork and Autopilot side by side, requirements and billing as of December 2026 with Microsoft sources, what changed since the Scout videos, two worked examples and a FAQ. License tiers are covered in unit 1; Cowork skills and schedules in practice are covered in unit 15.

---

# Copilot vs Cowork vs Autopilot: The AI Layers in Microsoft Copilot Explained

*Updated: December 4, 2026 · Reading time: about 17 minutes*

> **Short answer:** Copilot Chat answers one request at a time and leaves the next step to you. Cowork takes a goal, plans the steps, works across your apps and asks before sensitive actions such as sending mail [2][4]. Autopilot, previously called Scout, is a persistent agent with its own identity that keeps following up on work even when you are not there [5][12]. As of December 2026 Chat is part of your license, Cowork is generally available with usage-based billing, and Autopilot is a Frontier preview [1][2][5].

> **Key takeaways**
> - The new Copilot has a Home view where Chat and Cowork sit together, plus Code for building small tools and Autopilot for ongoing work [12].
> - The useful question is not "which layer is smartest" but "who does the last step": you (Chat), Cowork after your approval, or Autopilot within the limits you set.
> - Cowork acts with your permissions and asks before sensitive actions. Autopilot uses its own Microsoft Entra identity for some operations and an automated review that decides which actions need your approval [4][5][7].
> - Cowork, Code and Autopilot are billed by usage in Copilot Credits on top of the Microsoft 365 Copilot license [1][11]. Pay-as-you-go is $0.01 per credit as of December 2026 [13].
> - Cowork and Autopilot are off by default. An admin has to turn them on and cover users with a spending policy [6][13].
> - The two videos of this unit still say "Scout". Read it as Autopilot, and note that several details in the videos have changed (see below).

> **About this unit:** This article is unit 2 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The course is our own program and not a Microsoft certification. Previous unit: [Which Copilot do you have?](https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/) Next unit: [Prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/).

## The layers at a glance

On September 25, 2026 Microsoft introduced a new Copilot with three parts: Home, Code and Autopilot. "Home is your new starting point in Copilot, where Chat and Cowork come together in one place" [12]. Together that gives five things you may see in Microsoft Copilot.

| Layer | What it does | Who starts it | Billing (as of December 2026) | Status (as of December 2026) |
|---|---|---|---|---|
| **Home** | The start page where Chat and Cowork come together [12] | You | Not billed separately | Rolling out, starting with Frontier [12] |
| **Chat** | Quick questions, lookups and drafts in a conversation [12] | You, with a prompt | Part of your license (Copilot Chat or Microsoft 365 Copilot) [1] | Generally available |
| **Cowork** | "For work you delegate": you define a task and it runs end to end [12]. It sends emails, schedules meetings, creates documents and posts in Teams after your approval [2] | You, with a goal; also on a schedule or when an event happens [2] | Microsoft 365 Copilot license plus Copilot Credits [13] | Generally available for work or school accounts; preview for personal accounts [2] |
| **Code** | Turns a description into working software such as a dashboard, an internal tool or a script, with a live preview [8] | You | Usage-based [11] | Frontier preview [8][11] |
| **Autopilot** (previously Scout) | "A persistent, proactive and personal agent that keeps working even when you're not" [12] | Works toward outcomes you describe, including recurring automations [5] | Copilot Credits under a spending policy; not included in the Copilot license [6] | Frontier preview, initially for eligible customers in the United States [5][6] |

Microsoft's own training module puts the core idea in one line: "It's the same Copilot in both cases. What changes is your role" [15]. In Chat you steer each turn. In Cowork you hand over an assignment. With Autopilot you set outcomes and boundaries and check in on results.

## Chat: you do the last step

Chat is what most people mean by "Copilot". You ask, it answers, you decide what happens next. Microsoft's Cowork FAQ describes Chat as the tool that "helps you think through your work, supports fast, single-step inputs, and generates output for you to act on" [4]. Speed is seconds to minutes [4].

Typical Chat tasks:

- Summarize a long thread before a call.
- Draft a reply, a status update or a short brief.
- Compare two documents and list the differences.
- Explain a term or a policy.

Chat never sends, books or posts anything on its own. That is a limit and a safety feature. What Chat can reach depends on your license, which [unit 1](https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/) explains. How to ask well is the topic of [unit 3](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/).

## Cowork: you delegate, it asks before it acts

Cowork is for work with several steps that ends in an action. Microsoft Learn says Cowork "can carry out tasks on your behalf. You describe what you need, and Cowork sends emails, schedules meetings, creates documents, posts in Teams, and manages your calendar. You approve each action before it happens" [2]. Microsoft's training module describes it as "an assignment. You describe a goal, hand it off, and Copilot runs with it in the background" [15]. Tasks take minutes to hours [4].

Three properties matter for this unit:

1. **It uses your permissions.** "Cowork inherits your permissions, so it can access only the files and emails you can already access" [4]. It does not get a separate identity.
2. **It asks before sensitive actions.** Cowork shows an approval with a risk level indicator for medium and high risk actions. The button names the action, for example **Send** or **Post**. A dropdown lets you skip future prompts for similar actions, and **Cancel** stops the action [2].
3. **It can run without you starting it each time.** You can schedule prompts and set event-driven tasks that run when you receive an email or a Teams message [2]. By default, event-driven tasks prepare actions for your approval rather than acting on their own [4].

That dropdown to skip future prompts deserves a pause. It is convenient for low-risk, repeated actions. It also removes your last check. Our advice: skip prompts only for actions you would not mind seeing go wrong once, such as creating a draft document. Keep approval for anything that leaves your mailbox or your team.

**How to open it.** Open Microsoft Copilot at copilot.cloud.microsoft and select **Cowork** in the toggle at the top next to Chat [3]. Cowork also runs in the Microsoft Copilot desktop app for Windows and macOS and in the mobile apps [2].

Unit 15 of the course, [Copilot Cowork in practice](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/), covers skills, schedules and real tasks in detail. This unit stays with the question of when Cowork is the right layer.

## Code: build a small tool instead of a document

Code is the odd one out, because its output is software, not text. Microsoft Learn says the Code tab "turns what you describe into working software. You explain the outcome you want (a dashboard, an internal tool, a static website, a data transform, or a script) and Copilot Code builds it, shows you a live preview, and iterates with you until it works. You don't need to know how to code" [8].

As of December 2026 Code is a preview feature for members of the Frontier program [8]. Microsoft lists it among the experiences billed by usage [11]. Use it to try ideas, for example a small tracker for team requests. Do not build a business process on it yet, because preview features "may not be released for general availability" [8].

## Autopilot: persistent follow-through

Autopilot is the layer that changes the most about how you work. Microsoft Learn describes it as "a constant, cloud-based agent in Microsoft Copilot. Describe the outcome you want, the sources it should use, and boundaries for its actions. It can prepare documents, review accessible conversations, follow up on work, and run recurring tasks through automations" [5].

What makes it different:

- **Its own identity.** "Autopilot has its own workplace identity, memory, computer, and workspace. Each person can have one Autopilot" [5]. Its name, appearance, email address and Microsoft Entra identity make its contributions distinguishable from yours. Some operations use that identity, others use authorized access on your behalf [5]. It also has its own mailbox and calendar [5].
- **It does not ask at every step.** "Autopilot plans and carries out the work using its available capabilities, without asking you at each step" [5].
- **An automated review decides what needs you.** A second AI model compares each action with what you asked for [7]. Reading, searching and drafting run without interruption, with a small share spot-checked. Sending, sharing, deleting or changing content runs if it matches your request; otherwise you get an approval card. Payments and other sensitive browser steps always need your approval [7].
- **Only your own messages count.** "Instructions that appear in an email, a document, or a web page don't authorize an action, even if they claim to come from you" [7].

Approval cards appear in your one-on-one Teams chat with Autopilot and in Microsoft Copilot. If you do not answer before the request expires, that action does not run, while the rest of the task continues [7]. As of December 2026 there are no user or admin settings for the automatic review system [7].

### From Scout to Autopilot: what the videos get wrong now

Both videos in this unit were recorded when the agent was called Microsoft Scout. Microsoft launched Scout on June 2, 2026 as "our first Autopilot agent", powered by OpenClaw open-source technology, with each agent operating "under its own governed Entra identity" [14]. The page now carries the banner "Microsoft Scout is now Autopilot" [14], and the September announcement says "Autopilot, previously called Scout, is your digital teammate" [12].

Several details in the videos no longer match Microsoft's documentation as of December 2026:

| What the videos say | What Microsoft documents now |
|---|---|
| Scout is a desktop agent that works on your PC | Autopilot is cloud-based; its cloud computer is separate from your device and "can't access your local folders or apps". Where enabled, it can work in Microsoft Edge on your device when you ask [5][6] |
| Access through a GitHub Copilot license and GitHub credits | The accountable user needs a Microsoft 365 Copilot license, and usage is billed in Copilot Credits under a spending policy [6]. The June launch post did mention a GitHub Copilot license for installing the experience [14] |
| Frontier preview | Still true: Frontier enrollment, preview assignment and participation terms are required [5][6] |
| Tools such as Playwright and PowerShell | Not described in the current Autopilot documentation; treat as historical |

The videos' explanation of the three differences (trigger, identity, persistence) and their advice to prepare governance early are still useful.

## Three differences that matter

The second video of this unit sorts the layers by trigger, identity and persistence. That is a good lens. Here it is with current sources.

| | Chat | Cowork | Autopilot |
|---|---|---|---|
| **Trigger: who starts the work?** | You, each time | You, or a schedule or event you set up [2] | Ongoing, toward outcomes you set; recurring automations [5] |
| **Identity: whose account acts?** | Yours (it does not act) | Yours: "Every action Cowork takes is authorized through your Microsoft 365 account" [4] | Its own Entra identity for some operations, authorized access on your behalf for others [5] |
| **Persistence: how long does it keep going?** | One conversation | One task, minutes to hours [4] | Continuously, with its own memory and workspace [5] |
| **Approval** | Not needed; you act yourself | Before sensitive actions, with a risk indicator [2] | Automated review; approval card when an action does not match or is sensitive; payments always [7] |
| **Typical output** | An answer or a draft | A finished result: sent mail, booked meeting, created file | Follow-up done over days: prepared documents, reminders, recurring reports |

The identity row has a practical consequence. When Cowork sends a mail, it comes from you. When Autopilot acts under its own identity, colleagues can see that the agent did it [5]. For audit and accountability this is cleaner. It also means your organization has a new kind of actor to govern. Unit 18 covers that: [Control Copilot agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/).

## What each layer needs as of December 2026

| | Chat | Cowork | Code | Autopilot |
|---|---|---|---|---|
| License | Copilot Chat included with eligible plans; work data needs Microsoft 365 Copilot [1] | Microsoft 365 Copilot license [3] | Frontier preview [8] | Microsoft 365 Copilot license for the accountable user [6] |
| Usage-based billing | No | Yes, Cowork billing enabled [3] | Yes [11] | Yes, a spending policy that includes Autopilot [6] |
| Admin step | None beyond the license | Cowork is off by default; admins enable it and choose who gets access [13] | Frontier enrollment [8][9] | Off by default; Frontier enrollment, license, spending policy and activation [6] |
| Where | Copilot app, Outlook, Teams, Office apps | Web, desktop app (Windows, macOS), mobile [2] | Code tab in Microsoft Copilot [8] | Home tab in Microsoft Copilot on web or desktop; Teams chat; mobile apps [6] |
| Limits worth knowing | Fair use limits [1] | Personal accounts in preview [2] | Preview terms [8] | US only at first; optimized for English; one Autopilot per person [5][6] |

Autopilot also lists security capabilities it relies on: Microsoft Entra Agent ID (provisioned automatically), an isolated execution environment for which Microsoft names Microsoft Intune Plan 1 or Microsoft 365 E3, and Microsoft 365 audit logs [6]. Microsoft adds that activity in Autopilot "isn't a guarantee of a complete administrative audit record" [5].

Frontier features come with different terms. Microsoft says they "may be modified, suspended, or discontinued", may not be covered by standard support, and do not comply with ISO 27001, 27002 or 27018 [9]. That alone is a reason to keep Code and Autopilot away from regulated processes for now.

## How the cost works

Chat costs nothing beyond your license. The other three layers use Copilot Credits.

- **What counts.** For Cowork, Microsoft says the price of each task "is calculated from four inputs: model use, context retrieval, tool calls, and runtime" [13]. The Cowork FAQ lists model responses, tool and skill calls, image generation and browser tasks [4].
- **Price per credit.** "PayGo is priced at $0.01 per Copilot Credit" as of December 2026. A pre-purchase plan (P3) gives a discount for a committed volume [13].
- **Spending controls.** Admins set limits at tenant, group and user level, set alert thresholds and see usage by user, group and feature [13]. Users can see their credit usage and remaining balance in Microsoft Copilot [12].
- **No access.** If you see **Request access** in the Copilot app, you can ask your organization. If you see **Learn more**, these experiences are not turned on for your organization [11].

One detail surprises admins. The Cowork FAQ says "A low credit limit doesn't block access". To remove a user's access, remove them from every spending policy that includes Cowork [4].

Because the cost depends on the task, there is no fixed price per Cowork job. A short task with few tool calls costs less than a long research task that reads many files. Start with a pilot group, look at the usage report after two weeks and set limits from real numbers.

## Which layer fits which task?

Microsoft's training module gives a simple test: if a single prompt describes the task, use Chat. If your prompt "starts to look like a long list of steps", you may be describing a goal for Cowork [15]. Add two more questions for Code and Autopilot and you get this decision path:

1. Is the result an answer or a draft that you will use yourself? **Chat.**
2. Does someone still have to send, book, file or post something afterward? **Cowork.**
3. Is the result a small app, tracker or dashboard? **Code** (preview).
4. Does the work need follow-up over days without you starting it each time? **Autopilot** (preview), or a scheduled Cowork task today.
5. Does it pay, delete or commit the company? **No layer alone.** Keep a human decision.

| Task | Best layer | Why |
|---|---|---|
| Summarize a thread before a call | Chat | One step, you read the result |
| Draft a reply in your voice | Chat | You send it yourself |
| Collect weekly updates, build the status mail and send it after review | Cowork | Several tools, ends in a sent mail |
| Prepare a briefing every Monday morning | Cowork on a schedule | Recurring, generally available |
| A request tracker for your team | Code | The result is an app, not a document |
| Chase open action items across meetings for a project | Autopilot (preview) | Ongoing follow-through |
| Approve an invoice | Human | Payment and accountability |

## Worked example 1: one goal, three layers

**Goal:** "Prepare the customer review with Contoso next Tuesday."

- **With Chat** you ask for a summary of recent Contoso mail and a draft agenda. You read it, fix two points, then send the invitation, book the room and file the notes yourself. Time saved: the reading and the first draft.
- **With Cowork** you describe the goal once. Cowork collects the mail, drafts the agenda, creates the document and proposes a meeting. Before it sends the invitation, it shows an approval with the **Send** button [2]. You check the attendee list and approve. Time saved: most of the coordination.
- **With Autopilot** you would set the outcome once: "Before every Contoso review, prepare a briefing from the last month's mail and meetings, and remind me of open items two days ahead." Autopilot keeps track of the date and starts the preparation without a new prompt. Drafting runs without approval; sending the briefing to others would go through the automated review and, if it does not match your instruction, an approval card [7]. As of December 2026 this is a preview for eligible US Frontier customers [6], so it is not a basis for a customer process yet.

The goal is the same. The difference is how many steps you still do yourself.

## Worked example 2: an admin decides who gets Cowork

**Situation.** Priya runs Microsoft 365 for a company of 2,000 people. 400 have Microsoft 365 Copilot licenses. The service desk gets questions about the new Cowork toggle.

**Decisions.**

1. **Scope.** Cowork stays off for most users. Priya creates a spending policy for a pilot group of 40 people from sales operations and project management [13].
2. **Limits.** She sets a monthly limit per user and an alert at 75 percent for the group owner [13]. She notes that a low limit does not block access, so membership in the policy is the real switch [4].
3. **Data protection.** The Purview DLP policy for the Microsoft 365 Copilot location also covers Cowork, so labeled "Highly confidential" files are not used in responses [10].
4. **Rules for users.** A one-page guide: keep approval on for anything that leaves the company; do not use "skip future prompts" for sending mail; report surprising actions to the pilot channel.
5. **Autopilot and Code.** Not enabled. The company is outside the US, and Frontier terms do not meet its ISO requirements [6][9].
6. **Review.** After four weeks Priya compares credit use by user with the tasks people report as useful, then decides on a wider rollout.

**Lesson.** Cowork is a budget and a process decision as much as a feature. The admin controls exist; they only help if someone sets them.

## Common mistakes

1. **Calling everything "Copilot".** A colleague who says "Copilot sent the mail" might mean Cowork with an approval, or Autopilot after an automated review. Name the layer.
2. **Expecting Cowork with a license alone.** It also needs usage-based billing and admin enablement [3][13].
3. **Clicking "skip future prompts" on sending actions.** You lose the last check before something leaves your mailbox [2].
4. **Assuming a credit limit of zero removes access.** It does not. Remove users from the spending policy [4].
5. **Planning around Autopilot outside the US.** As of December 2026 availability is initially limited to eligible US Frontier customers [6].
6. **Taking the Scout videos literally.** The desktop agent and GitHub licensing described there no longer match the documentation [6].
7. **Using an autonomous layer for decisions with legal or financial weight.** Keep those with people, even when the tool asks for approval.

## Limits and licensing notes as of December 2026

- Cowork is generally available for work or school accounts; Cowork for personal accounts is in preview [2].
- Code and Autopilot are Frontier previews and subject to preview terms [8][9].
- Autopilot needs a Microsoft 365 Copilot license for the accountable user and a spending policy; "A Copilot license doesn't include Autopilot usage" [6].
- Autopilot is off by default, starts with eligible US customers and is optimized for English [6].
- Copilot Credits cost $0.01 each on pay-as-you-go; P3 offers a discount for committed volume [13].
- Status and names change quickly. Microsoft renamed Scout within four months of launch [12][14].

**Unit 2 checklist**

- [ ] I can explain Chat, Cowork, Code and Autopilot in one sentence each
- [ ] I know which layers are turned on for me (Request access or Learn more)
- [ ] I keep approvals on for anything that leaves my team
- [ ] I picked one recurring task to test as a Cowork task

## FAQ

### What is the difference between Copilot, Cowork and Autopilot?

Copilot Chat answers one request at a time and you act on the result. Cowork carries out multi-step tasks with your permissions and asks before sensitive actions [2][4]. Autopilot is a persistent agent with its own identity that follows up on work over time, with an automated review deciding which actions need your approval [5][7].

### What happened to Microsoft Scout?

Microsoft renamed it. "Autopilot, previously called Scout, is your digital teammate" [12]. The original Scout announcement now carries the banner "Microsoft Scout is now Autopilot" [14].

### Is Copilot Cowork included in my Microsoft 365 Copilot license?

No. Cowork needs the Microsoft 365 Copilot license and usage-based billing with Copilot Credits, and an admin has to enable it [3][13]. As of December 2026 pay-as-you-go credits cost $0.01 each [13].

### Can I use Autopilot today?

Only if your organization is in the Frontier program, has activated Autopilot for you, has a spending policy that covers you, and you hold a Microsoft 365 Copilot license. As of December 2026 availability is initially limited to eligible customers in the United States [6].

### Does Cowork send emails without asking?

Not by default. Cowork asks before sensitive actions such as sending an email or posting in Teams. You can choose to skip future prompts for similar actions, which removes that check [2].

### Can Autopilot access files on my PC?

No. Autopilot's cloud computer is separate from your device and cannot access your local folders or apps. Where enabled, it can work in Microsoft Edge on your device when you connect it [6].

### What is Copilot Code?

A tab in Microsoft Copilot that builds working software, such as a dashboard or a script, from a description and shows a live preview. As of December 2026 it is a Frontier preview [8].

## Conclusion and next steps

The layers in Microsoft Copilot differ in one thing above all: how much of the work they do without you. Chat gives you a result to act on. Cowork does the steps and asks before it acts. Autopilot keeps going under its own identity within limits you set. Code builds a small tool. As of December 2026 only Chat and Cowork are ready for everyday work; Code and Autopilot are previews with different terms.

**Next steps**

- [ ] Check in Microsoft Copilot whether you see Cowork, and whether it shows Request access or Learn more
- [ ] Pick one task you repeat every week and decide its layer with the five questions above
- [ ] Watch both videos of unit 2 on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/), reading "Scout" as Autopilot
- [ ] Continue with unit 3, [Prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/), because every layer starts with a clear request
- [ ] For agents and governance, read unit 11, [What is a Copilot agent?](https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/), and unit 15, [Copilot Cowork in practice](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/)

**Further reading on m365.fm:** [The new Microsoft Copilot: Home, Code and Autopilot explained](https://www.m365.fm/community/u/mirko-p/blog/new-microsoft-copilot-home-code-and-autopilot-explained/) · Episodes: [Copilot Cowork simply explained](https://www.m365.fm/show/episodes/copilot-cowork-simply-explained/), [Microsoft Scout simply explained](https://www.m365.fm/show/episodes/microsoft-scout-simply-explained/), [The Copilot credit trap](https://www.m365.fm/show/episodes/the-copilot-credit-trap-why-your-ai-economy-is-already-broken/) · Glossary: [Copilot Cowork](https://www.m365.fm/entity/copilot-cowork/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), [Microsoft Scout](https://www.m365.fm/entity/microsoft-scout/), [Frontier program](https://www.m365.fm/entity/frontier-program/), [Human in the loop](https://www.m365.fm/entity/human-in-the-loop/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened on December 4, 2026 and marked (S). "Last updated" dates are the ones shown on the pages at that time.

1. Microsoft Copilot overview (license comparison and usage-based billing; last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
2. Microsoft Copilot Cowork overview (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/cowork/ (S)
3. Get started with Cowork (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/cowork/get-started (S)
4. Cowork common questions (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq (S)
5. Autopilot (Frontier) overview (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/autopilot/overview (S)
6. Autopilot requirements (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/autopilot/requirements (S)
7. Autopilot approvals and permissions (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/autopilot/approval (S)
8. Copilot Code (Frontier) (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/code (S)
9. Get started with the Microsoft Copilot Frontier program (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier (S)
10. Learn about the Microsoft 365 Copilot policy location (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
11. Understand usage-based billing for AI at work. Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/understand-usage-based-billing-ai-at-work (S)
12. Spataro, J.: Introducing the new Copilot with Home, Code and Autopilot (September 25, 2026). Official Microsoft Blog. https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/ (S)
13. Lamanna, C.: Copilot Cowork is now generally available (June 16, 2026). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
14. Shahine, O.: Introducing Microsoft Scout, your always-on personal agent (June 2, 2026; banner "Microsoft Scout is now Autopilot"). Microsoft 365 Blog. https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/02/introducing-microsoft-scout/ (S)
15. Choose the right AI tool for the job (training module "Get more done with Copilot Cowork"). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/delegate-work-copilot-cowork/2-choose-right-ai-tool (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- Written from the unit 2 section of `grossartikel/how-to-use-microsoft-365-copilot.md`; all cited facts re-opened on December 4, 2026. New since the big article: Autopilot overview, requirements and approvals pages [5][6][7] (cloud-based, own mailbox and calendar, one per person, US-first, automated review, payments always need approval), Copilot Code page [8], Cowork FAQ [4] ("a low credit limit doesn't block access"), the training module [15].
- Videos MqoGC0bgbr8 and W0BdniGM_54 use "Scout". Outdated per current docs: desktop agent, GitHub Copilot license and GitHub credits, Playwright and PowerShell tooling. Still valid: trigger, identity and persistence as the three differences; prepare governance early.
- Kept out to avoid overlap: license tiers and prices (unit 1), Cowork skills, schedules and limits in practice (unit 15), agent governance (unit 18).
- Our recommendations without a Microsoft source: the "who does the last step" rule, the five-question decision path, the advice on "skip future prompts", both worked examples (fictional people).
- Not verified: Code billing details beyond "usage-based" [11]; the separate Code licensing page was not opened. Home rollout status is taken from [12] (Frontier first); check whether it reached all tenants.
- Volatile, recheck monthly: Autopilot and Code status and regions [5][6][8], credit price and P3 [13], Cowork personal-account preview [2], approval behavior [2][7].
- Word count H1 to end of conclusion (`wc -w`, excluding the "Further reading" line): 4187

### Round A: fact check 2026-12-04

- Re-opened [1], [2], [4], [5], [6], [7], [8], [11], [12], [13], [14]. Confirmed: Cowork quotes, approval UI, schedules and event triggers, platforms, GA for work accounts and preview for personal accounts [2]; permissions, durations, "a low credit limit doesn't block access" [4]; Autopilot definition, identity, one per person, mailbox and calendar, audit caveat [5]; requirements (license, credits, off by default, US first, English, no local folders, Edge, Entra Agent ID, Intune Plan 1 or M365 E3) [6]; automated review rules, cards in Teams and Copilot, expiry, no settings [7]; Code description and preview terms [8]; Request access vs Learn more [11]; Home, Autopilot renamed from Scout, user credit view [12]; Cowork GA June 16, 2026, four price inputs, $0.01 PayGo, P3, tenant/group/user limits, off by default [13]; Scout launch June 2, 2026, OpenClaw, Entra identity, GitHub Copilot license, rename banner [14].
- Fixed: the $0.01 credit price in Key takeaways now cites [13] only ([1] and [11] give no price).
- Note: the GA post [13] listed DLP as "coming soon"; the Purview page [10] now covers Cowork, so worked example 2 stands.
- Word count H1 to end of conclusion: 4230.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer (who does the last step, status of each layer); keyword in H1 and intro; meta title 56 and description 152 characters; FAQ 7 questions; course page linked 3 times; previous (unit 1) and next (unit 3) links correct.
- Expert read: no wrong claims found; Round A corrections kept. Only the "Actual" word count was updated.
- Word count H1 to end of conclusion: 4230.
