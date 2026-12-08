# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Copilot Roadmap for Leaders: Cowork, Autopilot (56 characters) |
| Meta description | Copilot Chat, Cowork and Autopilot (formerly Scout) as a leadership roadmap: status, cost model, readiness gates and a 12-month plan as of December 2026. (153 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-copilot-roadmap-for-leaders/ |
| Main keyword | Microsoft Copilot roadmap |
| Search intent | Planning: business and IT leaders who see Chat, Cowork and Autopilot (formerly Scout) announced in quick succession want to know what is available now, what is coming, what it means for budget and accountability, and in which order to adopt the layers |
| Secondary keywords | Copilot Cowork vs Scout, Microsoft Scout Autopilot, Copilot layers explained, Copilot roadmap 2027, Copilot Credits budget, Frontier program for leaders, Agent 365 cost management, Copilot adoption sequence |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,266 (`wc -w`, H1 to Author box, 2026-12-04, after Round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft Copilot roadmap for leaders 2027 Cowork Autopilot" and "Copilot vs Cowork vs Scout". The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| Microsoft Copilot Roadmap (microsoft.com/microsoft-365/roadmap) | Official feed of announcements, "Now available" and "Coming soon" items, a filterable roadmap browser with release phases | A list, not a plan; no cost model, no order of adoption, no readiness criteria |
| Directions on Microsoft, "Copilot Cowork" roadmap (July 29, 2026, about 800 public words) | Cowork vs Chat, license plus Copilot Credits, roadmap window mid-2026 to 2027, need for demand modeling and budget controls | No Autopilot, no credit price, no sequencing; full analysis behind a paywall |
| BDO, "Microsoft Copilot Cowork: combining human judgment with AI-powered execution" (June 26, 2026, about 1,100 words) | Leadership framing: strategy, governance, operating model, value measurement | No Autopilot, no costs or credits, no timeline or criteria for what comes first; ends with a services pitch |

**Gaps this article fills:** all three Copilot layers with their status as of December 2026 from Microsoft sources, what changed since the Scout videos, the three leadership questions each layer raises (trigger, identity, persistence), the shift from seat licenses to seats plus consumption, readiness gates before each layer, how to use the Frontier program as a leader, a 12-month roadmap, a worked example and how to keep the roadmap current. The ROI calculation is left to unit 3, agent governance to units 11 to 14.

---

# Microsoft Copilot Roadmap for Leaders: Chat, Cowork and Autopilot

*Updated: December 4, 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft's Copilot offer now has three layers that differ in how much work they do without a person. Chat answers, Cowork carries out multi-step tasks after your approval, and Autopilot (formerly Microsoft Scout) keeps working on its own with its own identity [3][4][6]. As of December 2026 Chat and Cowork are generally available, while Autopilot is a Frontier preview limited to eligible US customers [4][7]. A leadership roadmap should adopt the layers in that order, move the budget from seats alone to seats plus consumption, and set a readiness gate before each step. Microsoft's own feature list is the Microsoft Copilot Roadmap page [9]; this article turns it into a plan.

> **Key takeaways**
> - The layers differ in three ways that matter for leaders: who starts the work, whose identity acts, and how long it keeps going [4][6].
> - Cowork has been generally available since June 16, 2026. It needs the Microsoft 365 Copilot license plus Copilot Credits at $0.01 each on pay as you go, as of December 2026 [5].
> - Autopilot is "a constant, cloud-based agent" with "its own workplace identity, memory, computer, and workspace" [6]. It is off by default and needs a spending policy; "A Copilot license doesn't include Autopilot usage" [7].
> - The budget model changes: Microsoft 365 Copilot is $30 per user per month, but Cowork, Code and Autopilot are billed by consumption on top [1][2].
> - Frontier previews "may be modified, suspended, or discontinued" and "do not comply with ISO 27001, ISO 27002, or ISO 27018 requirements" [8]. Use them to learn, not to run regulated processes.
> - Both videos of this unit still say "Scout" and describe a desktop agent licensed through GitHub. Read Scout as Autopilot; several details have changed (see below).

> **About this unit:** This article is unit 2 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The course is our own program and not a Microsoft certification. Previous unit: [The Microsoft AI landscape](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-ai-strategy/). Next unit: [Is Copilot worth it?](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/)

## Why leaders need a Copilot roadmap now

In 2025 a Copilot decision was a license decision: who gets a seat. In 2026 Microsoft added two layers on top of that seat. Copilot Cowork became generally available on June 16, 2026 [5]. On September 25, 2026 Microsoft introduced a new Copilot with Home, Code and Autopilot, and said that "Autopilot, previously called Scout" is a persistent agent [3]. The official Microsoft Copilot Roadmap now lists Autopilot under "Coming soon" with the note that it "is now rolling out to eligible customers in Frontier" [9].

For a leader, this changes three things at once:

1. **The work model.** Some tasks are no longer done by a person with AI help. They are delegated to AI and checked by a person.
2. **The cost model.** Seats are predictable. Consumption is not. Cowork tasks are priced by "model use, context retrieval, tool calls, and runtime" [5].
3. **The accountability model.** When an agent acts under its own identity, someone has to own what it does.

The two videos of this unit explain these layers through Microsoft Scout. The videos are useful for the concepts, but the product moved after they were recorded. This article uses them as a starting point and turns the concepts into a plan.

## The three layers in one picture

The second video sorts the layers by trigger, identity and persistence. That is still the best lens for leaders. Here it is with current Microsoft sources.

| | Copilot Chat | Copilot Cowork | Autopilot (formerly Scout) |
|---|---|---|---|
| **What it does** | Answers and drafts in a conversation [1] | "Sends emails, schedules meetings, creates documents, posts in Teams, and manages your calendar. You approve each action before it happens" [4] | "Plans and carries out the work using its available capabilities, without asking you at each step" [6] |
| **Trigger** | A person, each time | A person, or a schedule or event such as an incoming email [4] | Ongoing work toward outcomes a person describes [6] |
| **Identity** | The user | The user | "Its own workplace identity, memory, computer, and workspace" [6] |
| **Persistence** | One conversation | One task, running in the cloud even when the laptop is off [5] | Continuous; "each person can have one Autopilot" [6] |
| **Status (December 2026)** | Generally available | Generally available for work or school accounts [4] | Frontier preview, initially eligible US customers [7] |
| **Cost model** | Included with eligible plans; full work data with the Microsoft 365 Copilot license [1][2] | Microsoft 365 Copilot license plus Copilot Credits [5] | Microsoft 365 Copilot license for the accountable user plus usage under a spending policy [7] |

A simple way to explain it to a leadership team: in Chat, the person does the last step. In Cowork, the person approves the last step. In Autopilot, the person sets the limits and checks the results.

The September announcement also named other pieces that are on the way. Home is the start page "where Chat and Cowork come together in one place", Code builds small apps from a description, and "Today" is "a proactive, personalized command center across mail, calendar, Teams threads, meetings and tasks" that entered private preview in October [3]. Copilot Managed Runtime, hosting for code "right inside your company's Microsoft 365 environment", is in preview [3]. None of these change the three-layer logic; they are surfaces and tools around it.

## From Scout to Autopilot: what the videos say and what changed

Both videos were recorded when Microsoft called the agent Scout. The concepts hold; several facts do not.

| What the videos say | What Microsoft documents as of December 2026 |
|---|---|
| Scout is the first "Autopilot", an agent that acts without waiting for a prompt | Still true in substance. The product itself is now called Autopilot, "previously called Scout" [3] |
| Scout runs with its own Entra ID identity | Still true: Autopilot has its own workplace identity, and Microsoft Entra Agent ID is "provisioned automatically" [6][7] |
| Scout is a desktop agent that watches your work on your PC | Now described as "a constant, cloud-based agent in Microsoft Copilot" [6] |
| Access through a GitHub Copilot license and GitHub credits | The accountable user needs "a Microsoft 365 Copilot license and consumption billing turned on" [7] |
| Tools such as Playwright, PowerShell and MCP servers under the hood | Not described in the current Autopilot documentation; treat as historical |
| Frontier preview required | Still true: "applicable Frontier preview program enrollment, preview assignment, and participation terms" [7] |

The videos also end with five steps to prepare now. Their spirit is right: learn the layers, start governance early, and do not wait for general availability to think about accountability. The steps later in this article replace the specific actions that relied on GitHub licensing.

## Three questions each layer raises for leaders

Each step up the layers moves a decision from a person to the system. That raises one leadership question per dimension.

### Trigger: who decides that work starts?

With Chat, a person decides every time. With Cowork, a person can set a schedule or an event, for example "when you receive an email or a Teams message" [4]. With Autopilot, the agent plans the steps itself toward an outcome [6].

**Leadership question:** Which processes are we willing to let start without a person pressing a button? Write the answer down per process type. Recurring internal reports are a good candidate. Anything that commits money or speaks to customers is not, at least not yet.

### Identity: whose name is on the result?

Cowork acts as the user. Autopilot has its own identity, and Microsoft says its name, appearance, email address and Entra identity make its contributions distinguishable from the person's work [6]. That is good for transparency. It also means your organization has a new kind of actor in mail threads, Teams chats and documents.

**Leadership question:** Who is accountable when an agent's action goes wrong? Microsoft's answer for Autopilot is built into the license: the "accountable user to whom the agent is assigned" [7]. Your policy should say the same in plain language. [Unit 11](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agents-digital-coworkers/) and [unit 12](https://www.m365.fm/learn/course/ai-transformation-leader/ai-change-management/) go deeper into what it means to manage people who work with agents.

### Persistence: how long does it keep going without anyone looking?

A Chat answer ends with the conversation. A Cowork task runs in the cloud and keeps running when the laptop is off [5]. Autopilot keeps working continuously [6]. Microsoft also warns that Autopilot "activity isn't a guarantee of a complete administrative audit record" [6].

**Leadership question:** How do we see what our agents did last week? Agent 365, which Microsoft calls "the observability platform for AI", gives "one view of the agents in your organization" [10]. Whether you need its paid features is a governance decision for [unit 13](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/); the point here is that persistence without visibility is the risk. Human checkpoints are the topic of [unit 14](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/).

## The budget shift: from seats to seats plus consumption

Most Copilot budgets were built on one number: license price times users. That number still exists, but it is now only the floor.

| Cost element | Price as of December 2026 | Behavior |
|---|---|---|
| Copilot Chat | Included with eligible Microsoft 365 subscriptions; agents billed on a metered basis [2] | Predictable |
| Microsoft 365 Copilot (enterprise) | $30 per user per month billed yearly; $31.50 billed monthly on an annual commitment [2] | Predictable |
| Microsoft 365 Copilot Business | $18 per user per month under a promotion between July 1 and December 31, 2026; originally $21 [2] | Predictable, but the promotion ends this month |
| Cowork, Code, Autopilot | Copilot Credits; PayGo "$0.01 per Copilot Credit", or a P3 pre-purchase with a discount for committed volume [5] | Variable, per task |
| Agent 365 | Standalone list price $15 per user per month; included in Microsoft 365 E7 at a list price of $99 per user per month [11] | Predictable |

Microsoft built the controls for the variable part. Admins can set spending limits at tenant, group and user level, define usage alerts, see usage reports by user, group and feature, and users see the cost of each task in credits [5]. Admins can also "set which model families are available to different groups of users" and manage spending policies "at scale with API access" [3]. Cost management in Agent 365 is "expanding beyond Cowork and Work IQ APIs to include Code and Copilot Managed Runtime" [3].

What this means for planning:

- **Budget in two lines.** One line for seats, one for consumption. Give the consumption line an owner and a monthly cap.
- **Start with group caps, not a tenant cap only.** A tenant cap stops everyone when one team overspends. Group caps keep the experiment contained.
- **Read the outcome reports.** Microsoft says "business leaders and admins can understand which Cowork tasks are generating the strongest outcomes" [3]. Use that to decide where to expand. The full business case method is in [unit 3](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/).
- **Watch the December deadline.** If you buy Copilot Business, the promotional price is documented only until December 31, 2026 [2]. Check the 2027 price before you sign or renew.

Microsoft itself says usage-based billing makes it important to track value from AI spend [5]. That is the right instinct. A consumption line without an outcome measure becomes the first item cut in the next budget round.

## Readiness gates before each layer

A roadmap is not a list of dates. It is a list of conditions. We recommend one gate per layer; the gates are our advice, not a Microsoft requirement.

| Layer | Gate: move on only when | Typical owner |
|---|---|---|
| Copilot Chat for everyone | A short usage guideline exists (what may be pasted, how to check answers) | Workplace team, legal |
| Microsoft 365 Copilot for selected roles | Oversharing in SharePoint and Teams has been reviewed for those roles; a manager per group has agreed to measure results | IT, business unit leaders |
| Cowork pilot | Spending policy and group caps are in place; the pilot group knows which actions to approve and which to cancel | IT, finance, pilot sponsor |
| Cowork scale-out | Two months of usage and outcome data; a decision on event-driven tasks per process type | Business unit leaders |
| Autopilot (Frontier) | Frontier enrollment approved by security and compliance; accountable users named; agent inventory visible | CIO, CISO, compliance |

The gate for Microsoft 365 Copilot is the one most often skipped. Copilot reaches what users can access. If permissions are too wide, every layer above inherits the problem. [Unit 7](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/) covers the information architecture behind this gate.

Cowork's approval model helps at the pilot stage. It "asks for your permission before taking sensitive actions" [4]. Users can choose to skip future prompts for similar actions. Decide upfront which kinds of actions your pilot users may stop approving.

## How to use the Frontier program as a leader

Autopilot and Code reach customers through the Frontier program first [3][7]. Frontier is one of three release options, next to Standard release (the default) and Deferred release, which comes about 30 days after Standard [8]. Admins with the AI Administrator, Security Administrator or Office Apps Administrator role turn it on in the Microsoft 365 admin center under **Settings** > **Org settings** > **Organization profile** > **Release preferences**, or in the older experience under **Copilot** > **Settings** > **View all** > **Copilot Frontier** [8]. They can choose all users or specific users and groups [8].

The terms are what leaders need to know [8]:

- Frontier features "may be modified, suspended, or discontinued".
- They "may not be covered by standard support commitments or service level agreements".
- HIPAA Business Associate Agreement coverage is not included, and some experiences may be paid-only.
- They "do not comply with ISO 27001, ISO 27002, or ISO 27018 requirements".

For Autopilot specifically: "Frontier enrollment alone doesn't enable every preview feature", it is "off by default", availability is "initially limited to eligible customers in the United States", and it is "optimized for English" [7]. Its isolated execution environment requires "Microsoft Intune Plan 1 or Microsoft 365 E3" [7].

Our advice: enroll a small, named Frontier group of people who understand preview risk, such as the AI program team and a few volunteers from IT and one business unit. Do not enroll all users to "be early". Treat Frontier as a lab with an exit plan, because names, licensing and features change. Scout was renamed Autopilot in September 2026 [3].

## A 12-month Copilot roadmap for 2027

This is a template for an organization that already has Microsoft 365 Copilot for some users. Adjust the quarters to your own planning cycle. It is our recommendation; Microsoft does not publish one.

**Quarter 1: consolidate the seat layer.**
- Review who has a Microsoft 365 Copilot license and who uses it. Move unused seats to roles with clear work patterns ([unit 5](https://www.m365.fm/learn/course/ai-transformation-leader/ai-personas-use-cases/)).
- Decide the Copilot Business renewal price for 2027 if it applies [2].
- Turn on Cowork for one pilot group of 20 to 50 people under a spending policy with a group cap [5].

**Quarter 2: learn what Cowork is good for.**
- Collect the outcome and usage data from the pilot [3][5].
- Pick three recurring tasks per pilot team and measure time and quality before and after.
- Write the rule for event-driven tasks: which may run on their own, which must prepare actions for approval.
- Invest in skills. [Unit 4](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/) explains why skills drive the return.

**Quarter 3: scale Cowork and prepare for agents with identity.**
- Expand Cowork to the teams where the pilot showed results; keep caps per group.
- Decide whether you need Agent 365 beyond the features included with your Microsoft Cloud subscription [11].
- If eligible, enroll a small Frontier group for Autopilot and name the accountable users [7][8].

**Quarter 4: decide on the next layer.**
- Review Autopilot's status on the Microsoft Copilot Roadmap and in Microsoft Learn [6][9].
- Present the leadership team with real numbers: seats, consumption, outcomes per team.
- Set the budget for the following year in two lines: seats and consumption.

## Worked example: a consulting firm plans its next layer

A consulting firm with 800 employees has licensed 400 people with Microsoft 365 Copilot. The managing board asks: "Should we wait for Autopilot or go further with Cowork now?" The people and numbers are fictional; the prices are list prices as of December 2026.

**Current cost.** 400 seats at $30 per user per month is $144,000 per year [2].

**The proposal.** The COO proposes a Cowork pilot for 40 project managers. Typical tasks: prepare a weekly client status report from mail and Teams threads, book follow-up meetings, draft the minutes into the project folder.

**The budget.** The firm sets a group cap and an alert threshold [5]. Because each task is priced by model use, retrieval, tool calls and runtime [5], there is no fixed price per report. The board approves a monthly consumption budget and asks for a review after eight weeks.

**The rules.** Project managers keep approval on for every email to a client. They may skip approval for creating draft documents in the project folder, an action the firm can easily undo. Event-driven tasks may prepare actions but not send them.

**The review.** After eight weeks the usage report shows which tasks were run most and what they cost. Two task types saved time; one, the minutes, needed so much rework that the team went back to Chat for it. The firm expands Cowork to all project managers for the two working task types and keeps the cap.

**Autopilot.** The firm is outside the United States, so Autopilot is not available to it yet [7]. Instead of waiting, it writes its accountability rule now: every agent with its own identity has a named accountable person, and that person's manager reviews agent activity monthly. When Autopilot reaches its region, the rule is already in place.

## How to keep your roadmap current

Copilot changes faster than most planning cycles. Build a simple routine:

- **Microsoft Copilot Roadmap.** Microsoft's roadmap page gives "estimated release dates and descriptions for commercial features", with filters for product, status, release phase (In development, Rolling out, Launched), platform and cloud instance [9]. Save a filter for Copilot and check it monthly.
- **Microsoft Learn pages for each layer.** The Cowork, Autopilot and Copilot overview pages show a "last updated" date [1][4][6]. When it changes, read again.
- **Release plans for business apps.** Microsoft stopped publishing Dynamics 365 release plans in September 2026; new capabilities are published to the "AI at Work roadmap" instead [12].
- **Message center.** In the Microsoft 365 admin center under **Health** > **Message center**, Microsoft posts upcoming changes for your tenant and tries to give at least 30 days' notice when an admin must act. Filter by service and timing of change, and keep the weekly email digest on [13].
- **One owner.** Give one person in the AI program the job of reading these sources and reporting changes to the leadership team once a month.

## Common mistakes

- **Planning Copilot as a single product.** The layers have different costs, risks and owners. One "Copilot project" hides that.
- **Skipping the seat gate.** Cowork and Autopilot inherit whatever access problems the Microsoft 365 Copilot layer has.
- **Budgeting only seats.** Consumption billing for Cowork started on June 16, 2026 [5]. A budget without a consumption line will be surprised.
- **One tenant-wide cap.** It stops everyone at once. Use group caps.
- **Enrolling everyone in Frontier.** Frontier features have different support and compliance terms [8].
- **Waiting for Autopilot before thinking about accountability.** The accountability question exists the moment any agent acts under its own identity.
- **Trusting old videos for licensing.** The GitHub licensing path described in the Scout videos is not how Autopilot is licensed now [7].
- **Letting users skip all approvals.** Cowork allows skipping future prompts for similar actions [4]. Decide which actions may never be skipped.

## Limits and licensing notes as of December 2026

- Copilot Chat is included with eligible Microsoft 365 subscriptions [2]; Microsoft 365 Copilot is $30 per user per month billed yearly [2].
- Copilot Business is $18 per user per month under a promotion that ends December 31, 2026, originally $21 [2].
- Cowork is generally available for work or school accounts and in preview for personal accounts [4]. It requires the Microsoft 365 Copilot license and Copilot Credits; PayGo is $0.01 per credit, and P3 offers a discount for committed volume [5].
- Premium Copilot users get "full access to Copilot Cowork, Copilot Code and Autopilot via usage-based billing" [1], subject to admin enablement and policies.
- Autopilot is a Frontier preview, off by default, initially limited to eligible US customers and optimized for English. It requires a Microsoft 365 Copilot license for the accountable user, consumption billing and a spending policy [7].
- Agent 365 is $15 per user per month standalone or part of Microsoft 365 E7 at $99 per user per month; agent registry and agent identity come with a Microsoft Cloud subscription, while the FAQ is unclear on whether audit logs for agent activity need an Agent 365 license [11].
- Frontier features are not covered by ISO 27001, 27002 or 27018 [8].

**Unit 2 checklist**

- [ ] I can explain Chat, Cowork and Autopilot by trigger, identity and persistence
- [ ] I know which layers are available in our tenant today
- [ ] Our AI budget has a seat line and a consumption line, each with an owner
- [ ] We have a readiness gate before each layer
- [ ] We know who is accountable for an agent that acts under its own identity

## FAQ

### What is the difference between Copilot, Cowork and Scout?

Copilot Chat answers one request at a time. Cowork carries out multi-step tasks with your permissions and asks before sensitive actions [4]. Scout, now called Autopilot, is a persistent agent with its own identity that plans and carries out work without asking at each step [3][6].

### Is Microsoft Scout still available?

Microsoft renamed it. "Autopilot, previously called Scout" is described in the September 25, 2026 announcement [3]. As of December 2026 Autopilot is a Frontier preview, initially for eligible customers in the United States [7].

### Is Copilot Cowork included in the Microsoft 365 Copilot license?

The license is required, but usage is billed separately in Copilot Credits. As of December 2026 pay as you go costs $0.01 per credit [5].

### How do I budget for Copilot Credits?

Set a separate consumption budget, use group caps and alerts, and review usage reports by user, group and feature [5]. Each task's price depends on model use, context retrieval, tool calls and runtime, so start with a pilot and set limits from real data [5].

### Where can I see the Microsoft Copilot roadmap?

On Microsoft's Copilot roadmap page, which lists announcements, "Now available" and "Coming soon" items and a filterable roadmap browser [9]. Check the Microsoft Learn page of each layer for its current status [1][4][6]. Admins see dated changes for their own tenant in the Message center [13].

### Should we join the Frontier program?

Only with a small, named group. Frontier features may be changed or discontinued, may lack standard support, and do not comply with ISO 27001, 27002 or 27018 [8].

### Who is accountable for what Autopilot does?

Microsoft ties each Autopilot to an "accountable user to whom the agent is assigned", who must hold a Microsoft 365 Copilot license [7]. Your internal policy should name that person's responsibilities.

## Conclusion and next steps

The Copilot offer is no longer one product. Chat answers, Cowork acts after approval, and Autopilot keeps working under its own identity. As of December 2026 the first two are ready for business use and the third is a Frontier preview with US-first availability. A Microsoft Copilot roadmap for leaders adopts the layers in order, sets a readiness gate before each, budgets seats and consumption separately, and answers the accountability question before the first agent acts on its own.

**Next steps**

- [ ] Check which layers are turned on in your tenant and who can use them
- [ ] Add a consumption line with an owner and a cap to next year's AI budget
- [ ] Write the readiness gates for your organization, using the table above
- [ ] Watch both videos of unit 2 on the [course page](https://www.m365.fm/learn/course/ai-transformation-leader/), reading "Scout" as Autopilot
- [ ] Continue with unit 3, [Is Copilot worth it?](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/), to build the business case for each layer

**Further reading on m365.fm:** [Is Microsoft Copilot worth it?](https://www.m365.fm/learn/course/copilot-productivity-professional/is-microsoft-copilot-worth-it/) · Episodes: [Copilot Cowork simply explained](https://www.m365.fm/show/episodes/copilot-cowork-simply-explained/), [Microsoft Scout simply explained](https://www.m365.fm/show/episodes/microsoft-scout-simply-explained/) · Glossary: [Copilot Cowork](https://www.m365.fm/entity/copilot-cowork/), [Microsoft Scout](https://www.m365.fm/entity/microsoft-scout/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), [Frontier program](https://www.m365.fm/entity/frontier-program/), [Microsoft Agent 365](https://www.m365.fm/entity/agent-365/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened on December 4, 2026 and marked (S). "Last updated" dates are the ones shown on the pages at that time.

1. What is Microsoft Copilot? Copilot overview with license comparison (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
2. Microsoft 365 Copilot Chat (US price page with Microsoft 365 Copilot and Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)
3. Spataro, J.: Introducing the new Copilot with Home, Code and Autopilot (September 25, 2026). Official Microsoft Blog. https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/ (S)
4. Microsoft Copilot Cowork overview (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/cowork/ (S)
5. Copilot Cowork is now generally available (June 16, 2026). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
6. Autopilot (Frontier) overview (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/autopilot/overview (S)
7. Autopilot requirements (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/autopilot/requirements (S)
8. Get started with the Microsoft Copilot Frontier program (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier (S)
9. Microsoft Copilot Roadmap (roadmap page; "Coming soon" section: "Microsoft Autopilot is now rolling out to eligible customers in Frontier"). Microsoft. https://www.microsoft.com/en-us/microsoft-365/roadmap (S)
10. Microsoft Agent 365 overview (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-agent-365/overview (S)
11. Microsoft Agent 365 licensing FAQ. Microsoft Licensing. https://www.microsoft.com/licensing/faqs/122 (S)
12. Sustainability Manager, 2026 release wave 1 plan (note that release plans are no longer published from September 2026; last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/release-plan/2026wave1/enterprise-resource-planning/sustainability-manager/ (S)
13. Message center in Microsoft 365 (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/message-center (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Researched from Microsoft Learn and microsoft.com; video summaries from data/video_seo/en.json.gz (MqoGC0bgbr8, W0BdniGM_54).
- Videos still say "Scout". Outdated per current docs: desktop agent (now cloud-based [6]), GitHub Copilot license and GitHub credits (now Microsoft 365 Copilot license plus consumption billing [7]), Playwright, PowerShell and MCP tooling (not in current docs). Still valid: trigger, identity, persistence; own Entra identity [6][7]; Frontier preview [7].
- Leadership angle chosen to avoid overlap with the Copilot Productivity Professional unit on the same layers (that unit is not linked here to keep the two articles apart) and with neighbouring units: ROI method (unit 3), skills (unit 4), agent governance and human checkpoints (units 11 to 14).
- Our recommendations without a Microsoft source: the readiness gates, the 12-month roadmap, the Frontier enrollment advice, the worked example (fictional firm), the common mistakes.
- Roadmap page [9]: the roadmap browser showed "0 Updates found" in the fetched view; the "Coming soon" section lists Microsoft Autopilot as in development, announced November 17. Recheck the exact page URL; the id parameter may not map to a single feature.
- [12] is a Dynamics 365 release plan page used only for the statement that release plans stopped in September 2026 and moved to the AI at Work roadmap.
- Volatile, recheck monthly: Autopilot status and regions [6][7], credit price and P3 [5], Copilot Business promotion end and 2027 price [2], Agent 365 prices [11], "Today" and Copilot Managed Runtime previews [3].
- Internal links checked in repo data: entities copilot-cowork, microsoft-scout, copilot-credits, frontier-program, agent-365, mirko-peters; episodes copilot-cowork-simply-explained and microsoft-scout-simply-explained (data/sidebar_related.json). Related live article is-microsoft-copilot-worth-it was given by the task as live.

### Round A: fact check 2026-12-04

- Re-opened: [1], [2] ($30, $31.50 monthly on annual commitment, Copilot Business $18 from $21 until Dec 31, 2026), [3], [4] (Nov 18, 2026), [5], [6] (Nov 24, 2026), [7] (Nov 17, 2026), [8] (Nov 16, 2026; both admin paths and terms confirmed), [9], [11] ($15 standalone, E7 $99 confirmed).
- Fixed: roadmap [9] URL without the id parameter (the parameter maps to no item); the "Coming soon" text now reads that Autopilot "is now rolling out to eligible customers in Frontier" (the old claim "since November" was not on the page). Removed "minutes to hours" for Cowork tasks (not in [4] or [5]). Agent 365: the FAQ lists audit logs both as included and as licensed; reworded. "Scout became Autopilot within four months" softened to the September 2026 rename.
- Not re-opened (fetch budget): [10], [12].

### Round B: critic/SEO/expert 2026-12-04

- Search intent: many searches for "Microsoft Copilot roadmap" want the official roadmap; the short answer now names the Microsoft Copilot Roadmap page [9] before turning it into a plan.
- Expert: added the Message center (Health > Message center, 30 days' notice for required admin action, weekly digest) as a source for keeping the roadmap current, new source [13] opened today; also in the roadmap FAQ.
- SEO: meta title 56, description 153 characters; keyword in H1, intro and three H2s; FAQ 7; course page linked twice; previous and next unit links correct.
- No other changes; layers, gates and 12-month plan are sound and do not repeat units 1 and 3 beyond the shared price facts.
- Final word count: 4,266.
