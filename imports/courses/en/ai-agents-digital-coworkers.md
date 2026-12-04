# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Agents as Digital Coworkers: A Guide for Leaders (51 characters) |
| Meta description | What changes when an AI agent joins your team: identity, owner, access, cost and limits in Microsoft 365, with a checklist for leaders. (135 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/ai-agents-digital-coworkers/ |
| Main keyword | AI agents as digital coworkers |
| Search intent | Informational with a decision at the end: business and IT leaders who hear that agents will "join the team" want to know what that means in practice in Microsoft 365, which agents really act like coworkers, what they need (identity, owner, access, budget) and which work to hand to them first |
| Secondary keywords | digital coworker Microsoft 365, AI agent as team member, agent identity Entra Agent ID, Copilot Autopilot own mailbox, human-agent ratio, agent boss, Agent 365 agent registry, onboarding an AI agent |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4540 (`wc -w`, H1 to end of conclusion, 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI agents as digital coworkers what it means for teams". The Microsoft WorkLab article was opened and read. The other pages could only be judged from their titles and snippets because the shared fetch budget of this session ran out.

| Page | What it covers (from title, snippet or full read) | Gaps |
|---|---|---|
| Microsoft WorkLab "AI at work: How human-agent teams will reshape your workforce" (April 11, 2025, read) | Human-agent teams, the human-agent ratio, the "agent boss", new oversight roles | No product mechanics: no identity, owner, permissions, billing or limits; written before Cowork, Autopilot and Agent 365 existed |
| datarobot.com "Digital coworkers: How AI agents are reshaping enterprise teams" | Vendor view of agents as team members | Not about Microsoft 365; no licensing or governance paths |
| ibm.com "When the AI agent joins the org chart" | Org chart and role questions | Not about Microsoft 365 |
| salesforce.com "Agentic teammates", zoho.com "AI agents as digital employees" | Vendor product pages | Product marketing for other platforms |

**Gaps this article fills:** a clear line between assistants, delegated agents and agents with their own identity in Microsoft 365 as of December 2026; a four-test check for "is this really a coworker"; the onboarding view (identity, access, owner, review, offboarding) mapped to Microsoft Entra Agent ID and Agent 365; costs and limits with Microsoft sources; two worked examples from the unit videos with outdated claims flagged. Governance against sprawl (unit 13), human checkpoints (unit 14) and the manager's role in the transition (unit 12) are left to those units.

---

# AI Agents as Digital Coworkers: What Changes When the Next Team Member Is an Agent

*Updated: December 4, 2026 · Reading time: about 17 minutes*

> **Short answer:** An AI agent becomes a "digital coworker" when it does work on its own over time, has a clear scope, acts with an identity you can see and audit, and has a human owner who answers for it. In Microsoft 365 that line is real as of December 2026: Copilot Cowork works under your identity and asks before sensitive actions [6], while Autopilot (preview) and agents with their own Microsoft Entra agent identity act as separate, named participants [3][4][5]. Treat such an agent like a new hire: give it a job description, minimal access, an owner, a review rhythm and an exit plan.

> **Key takeaways**
> - "Coworker" is a management decision, not a product name. Four tests help: own identity, defined scope, persistence over time, and a named human owner.
> - Cowork acts with your permissions and inherits your access [6]. Autopilot has "its own workplace identity, memory, computer, and workspace", its own mailbox and calendar, and one per person [5].
> - Microsoft Entra Agent ID gives agents identities that get "the same identity-driven protections as users and workloads" [3]. An agent's user account can hold licenses but cannot have passwords or privileged admin roles [4].
> - Agent 365 lists every agent in a registry with its owner, usage and risks, and flags agents without owners [1][2].
> - Microsoft's own guidance says: "Agents fail more often from unclear ownership than from technical problems" [8].
> - Costs come in layers as of December 2026: Copilot licenses, Copilot Credits for Cowork at $0.01 each on pay-as-you-go, and per-user Agent 365 licensing for agent governance [1][3][7].

> **About this unit:** This article is unit 11 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm for business and IT leaders, with a final test and a certificate from M365.FM. The course is our own program and not a Microsoft certification. Previous unit: [A governed learning center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/). Next unit: [Leading the coworker transition](https://www.m365.fm/learn/course/ai-transformation-leader/ai-change-management/).

## What "digital coworker" means in Microsoft 365

The phrase covers very different things. A chat assistant that drafts an email is not a coworker. It waits for you, does one step and hands the result back. A coworker takes a piece of work, keeps it moving and answers for the result through someone.

Microsoft describes the shift in three phases in its 2025 Work Trend Index. First, AI acts as an assistant and helps people do the same tasks faster. Second, agents join teams as "digital colleagues" and take on specific tasks at human direction. Third, humans set direction for agents that run "entire business processes and workflows" and check in as needed [9]. Microsoft also says the phases are not strictly linear, and an organization can be in all three at once [9]. That matches what most leaders see: one team still learns to prompt, another already lets an agent prepare weekly reports.

As of December 2026, Microsoft 365 offers four kinds of AI help that sit at different points on this line.

| Kind of AI help | Example in Microsoft 365 | Whose identity acts | Works over time | Coworker? |
|---|---|---|---|---|
| Assistant | Copilot Chat | Yours | No, one request at a time | No |
| Delegated agent | Copilot Cowork | Yours: "Cowork inherits your permissions" [6] | Minutes to hours per task, plus scheduled and event-driven tasks [6] | Partly: it does the work, you stay the actor |
| Personal agent with own identity | Autopilot (Frontier preview) | Its own: name, email address and Microsoft Entra identity "distinguish its contributions from yours" [5] | Yes, it follows up on commitments and runs routines, also while your device is off [5] | Yes, for one person |
| Team or process agent | An agent built in Copilot Studio or by a partner, with an Entra agent identity and, where needed, an agent user account [3][4] | Its own agent identity | Yes, as long as it is running | Yes, for a team or process |

The table already shows the main point of this unit. The more an agent acts under its own name, the more it needs the things a new employee needs: an identity, access rules, a manager and a way to leave the company.

The two videos of this unit show both ends. The first describes an "invisible employee" in IT support: an autonomous agent with its own Entra identity, a defined scope and strict permissions. The second explains Copilot Cowork, which takes a whole goal and carries it out across apps while you do something else. Both are useful. They are not the same kind of coworker.

## Four tests: is this agent really a coworker?

We use four questions to decide how to treat an agent. They are our own working rule, not a Microsoft definition, but each one maps to a Microsoft control.

**1. Does it have its own identity?** If the agent acts under the user's account, like Cowork, the user is the actor in every log and every sent mail. If it has its own identity, like Autopilot or an agent with an Entra agent identity, it shows up as a separate participant [3][5]. Microsoft Entra Agent ID exists because organizations "need purpose-built identity constructs to authenticate, authorize, govern, and protect these nonhuman identities" [3].

**2. Is its scope written down?** A coworker has a job. An agent needs the same: which tasks, which data, which systems, and which actions it may never take. Autopilot works this way by design: you describe the outcome, the sources it should use and the boundaries for its actions [5].

**3. Does it keep working without being asked each time?** Cowork can run scheduled or event-driven tasks, and by default event-driven tasks prepare actions for your approval rather than acting on their own [6]. Autopilot "can run scheduled work while your device is off" [5]. Persistence is what turns a tool into a colleague, and it is also what creates risk.

**4. Is there a named human owner?** Agent 365 shows "who owns it" for every agent in the registry and counts "agents without owners" as a governance gap that needs action [1][2]. The Cloud Adoption Framework is blunt: "The business function that relies on an agent owns its outcomes. It also accepts the agent's residual risk" [8].

If the answer to all four is yes, manage the agent like a team member. If the answer to the first is no, as with Cowork, you are managing a person who delegates, which is a training and policy question for the user. If the answer to the fourth is no, stop and assign an owner before anything else.

## Onboarding a digital coworker: the HR view

Leaders understand onboarding. That makes it a good lens for agents. Every step a new hire goes through has a counterpart in Microsoft 365 as of December 2026.

| New hire | Digital coworker | Microsoft mechanism |
|---|---|---|
| Job description | Written scope: tasks, data, allowed and forbidden actions | Agent instructions and boundaries, for example in Autopilot [5] |
| Employee ID and account | Agent identity, and if needed an agent's user account | Microsoft Entra Agent ID [3]; agent user accounts [4] |
| Access badge | Least privilege access to data and tools | "Microsoft Entra controls what each agent can access" [1] |
| Manager | Named owner in the business, sponsor where required | Owner in the Agent 365 registry [1][2] |
| Probation and reviews | Usage, quality and risk checks on a fixed rhythm | Agent registry usage and risk view [1]; agent insights in the Copilot Dashboard [12] |
| Budget line | Consumption cost per business unit | Copilot Credit usage and spending limits in Agent 365 [1]; spending limits for Cowork [7] |
| Exit interview | Retirement of low-value or ownerless agents | Lifecycle rules in Agent 365 [2] |

A few details matter for leaders because they shape what the agent can and cannot become.

**Identity is optional, but deliberate.** Microsoft advises creating an agent's user account "only when the agent needs its own user identity to access a resource" [4]. Each agent identity has at most one such account, the link cannot be changed later, and the account cannot hold passwords or passkeys [4]. It can be added to Entra groups and, "similar to human users", to administrative units, but not to role-assignable groups, and it cannot hold privileged administrator roles [4]. In plain words: the agent can be a member of the team, but not an admin.

**Mailbox and Teams presence come through Agent 365.** To give an agent "digital worker capabilities such as a mailbox, Teams presence, or HR system integration", Microsoft says to create the agent through Microsoft Teams, with Agent 365 as the foundation. An account created only through Microsoft Graph gets an identity but no Microsoft 365 capabilities [4]. So the agent that answers in a Teams channel and has its own address is a product decision, not a side effect.

**Licenses can apply.** An agent's user account "can be assigned licenses, which is often necessary for provisioning Microsoft 365 resources" [4]. Plan for this in the budget.

**Security tools treat agents like users.** Agent identities receive "adaptive access policies, real-time risk detection, lifecycle management, and network-level controls", and all agent authentication and activity is logged [3]. Purview helps stop agents from oversharing, Defender watches for threats, and a risky agent can be blocked "right away" while the security team investigates [1].

If you want a deeper look at the identity side, our blog post [Agent 365 and Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/) walks through it.

## Which work suits a digital coworker

Not every process should get an agent. The Cloud Adoption Framework gives a useful test for technical fit: agents suit tasks that require reasoning over variable inputs. "Weak candidates follow fixed and predictable steps. Conventional workflow automation handles those steps at lower cost and risk" [8]. If a flow in Power Automate can do it, an agent is the more expensive and less predictable choice.

The same guidance asks about people, not only technology. Strong candidates have "short rollout timelines and limited disruption to how people work". Weak candidates "threaten established roles or habits", and "their adoption stalls without a deliberate change plan" [8]. And: "An agent that people avoid delivers no value regardless of its technical quality" [8].

Use this checklist before you give an agent a seat on the team:

- [ ] The work needs judgment on messy input: mails, tickets, documents, meeting notes.
- [ ] The work recurs often enough to pay for setup, review and running costs.
- [ ] Mistakes are visible and can be fixed before they reach a customer or a ledger.
- [ ] The data the agent needs is in Microsoft 365 or a connected system, with clean permissions.
- [ ] A business owner says "this is mine" and accepts the residual risk.
- [ ] There is a baseline today, so you can show improvement later. "Claims of improvement lack credibility without a baseline" [8].
- [ ] The people whose work changes were asked, not told.

Good first candidates are usually coordination work: chasing follow-ups, preparing status reports from several sources, first-line triage, and collecting inputs before a meeting. Poor first candidates are payments, HR decisions about individuals and anything where a wrong action cannot be undone.

## Worked example 1: the "invisible employee" in IT support

The first video of this unit argues that a ticket is proof that support arrived too late. By the time a user opens a ticket, they have already lost time and context. Manual triage stops scaling in large Microsoft 365 tenants because the combinations of users, devices, apps and policies grow faster than the team.

The video's answer is an autonomous agent that watches signals from Entra, Intune, Teams and SharePoint, fixes known issues and checks the result. Here is how that idea looks when you apply the four tests and the onboarding table. The company and numbers are invented for illustration.

**Situation.** A company with 6,000 employees gets about 900 tickets a week. A third are repeat issues: sync errors in OneDrive, Teams meetings that fail to join, expired sign-in sessions on managed devices.

**Scope.** The service desk lead writes a one-page job description for the agent: detect three named problem types, run the approved fix, verify, and tell the user what happened. It may not change licenses, reset multifactor authentication or touch admin roles. Anything else becomes a ticket with the evidence attached.

**Identity and access.** The agent gets its own Entra agent identity, so every action is logged under its name and not under a technician's account [3]. It receives only the permissions those three fixes need. Because an agent's user account cannot hold privileged admin roles [4], the design starts with narrow, custom permissions by default.

**Owner.** The service desk lead is the owner in the Agent 365 registry [1]. The security team can block the agent at once if Defender flags risky behavior [1].

**Human checkpoint.** The video stresses human approval for high-impact actions. In this design the agent fixes the three known patterns alone and asks a technician for everything else. How to design such checkpoints is the topic of unit 14, [Runaway agents and human checkpoints](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/).

**Measures.** The video suggests new metrics such as the autonomous resolution rate. We would add three more: the rate of fixes that had to be undone, the time from first signal to fix, and the share of tickets that still arrive for the three covered issues. The baseline is the last quarter's ticket data.

**What a leader should take from it.** The agent does not replace the service desk. It removes the repeat work, and the team moves to the cases that need people. That shift changes job content, which is why unit 12 deals with the manager's side.

## Worked example 2: a sales manager and her delegated agent

The second video explains Copilot Cowork. Regular Copilot handles one task at a time and leaves the coordination to you. Cowork takes a whole goal and carries it out over minutes or hours across several apps while you work on something else [6]. Here is the same idea from a leader's point of view, again with an invented person.

**Situation.** Lena leads a sales team of eight. Every Monday she spends about two hours collecting pipeline notes from mails and Teams chats, booking one-to-ones and sending a summary to her director.

**What she delegates.** She gives Cowork the goal: collect last week's customer updates from her mail and the team channel, draft the summary in Word, propose one-to-one slots and prepare the invitations. Cowork can only reach files and mails Lena can already access [6]. Before it sends a mail or posts in Teams, it shows an approval prompt [6].

**What it is and is not.** Cowork is a strong delegate, but it acts as Lena. In the logs and in her director's inbox, Lena sent the summary. So the accountability does not move. Lena reviews the draft, approves the send and owns the result.

**When it would become Autopilot.** If Lena wanted something that keeps following up on her team's commitments during the week and has its own mailbox and calendar, that is Autopilot. It is a preview as of December 2026 and needs Frontier enrollment [5]. Microsoft advises to "review the actual result in its destination rather than treating an approval or progress message as proof of completion" [5]. That is good advice for any coworker.

**Outdated points in the video.** The Cowork video names Frontier early access as a requirement. Cowork became generally available worldwide on June 16, 2026, so Frontier is no longer needed for Cowork itself [7]. The video also lists 13 built-in skills. We could not confirm that number in current Microsoft documentation, so treat it as a snapshot. The other requirements in the video, a Microsoft 365 business or enterprise plan, a Copilot license, files in OneDrive or SharePoint and credit-based pricing, still match the general direction of the current documents [6][7]. For a full comparison of Copilot, Cowork and Autopilot, see unit 2, [Copilot, Cowork and Scout](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-copilot-roadmap-for-leaders/).

## The human-agent ratio and the "agent boss"

Once agents count as team members, a new planning question appears. Microsoft calls it the human-agent ratio: how many agents each role needs and how many humans are needed to guide them [9]. Microsoft's WorkLab adds that the right ratio "will vary by task, process, and industry", and that getting it wrong can mean either missing value or adding "AI overwhelm" for employees [10].

The same sources describe the "agent boss": "someone who builds, delegates to, and manages agents to amplify their impact" [9]. WorkLab expects that "everyone from interns to the C-suite" will oversee their own set of agents [10].

Some numbers help calibrate expectations. In the 2025 survey, 81% of leaders expected agents to be moderately or extensively integrated into their AI strategy within 12 to 18 months, and 82% were confident they would use digital labor to expand workforce capacity [9]. By the 2026 report, active agents in Microsoft 365 had grown 15 times year over year, and 18 times in large enterprises [11]. These are Microsoft's survey and telemetry numbers, not independent measurements, and the 2026 report itself says its findings are statistical associations, not causal effects [11].

For leaders, the ratio is less a target than a design question. Ask it per process:

- Which steps in this process need judgment, relationships or accountability that only a person can carry?
- Which steps are coordination that an agent could own end to end?
- How many agents can one person review well, given how often the agents act and how risky their actions are?
- Who covers when the owner is on leave?

One person owning twenty agents that mail customers is a ratio problem, even if each agent works.

## Costs and licensing as of December 2026

Digital coworkers are not free, and the costs come in layers. All prices and terms below are as of December 2026 and change often.

| Layer | What it covers | Cost model (as of December 2026) |
|---|---|---|
| Microsoft 365 Copilot license | Copilot in the apps; required for Cowork | Per user license [7] |
| Cowork usage | Each Cowork task, priced by model use, context retrieval, tool calls and runtime | Copilot Credits; pay-as-you-go "priced at $0.01 per Copilot Credit", or a prepaid usage commitment with a discount [7] |
| Autopilot | Persistent personal agent | Frontier preview; access needs enrollment and preview terms [5] |
| Agent identities | Entra Agent ID | "Agent ID is available for all Microsoft Entra customers" [3] |
| Security and governance for agents | Entra security features for agents, registry, Agent Map, Purview and Defender coverage | Microsoft Agent 365, licensed per user; included in Microsoft 365 E7 and available as an add-on to Microsoft E5, A5 or Business Premium [1][3] |
| Agent user accounts | Microsoft 365 resources for the agent | Licenses may be needed [4] |

Two governance facts belong in every budget conversation. First, "Cowork is off by default", and admins set spending limits at tenant, group and user level [7]. Second, Agent 365 shows Copilot Credit usage by user, group, agent and service, and lets admins set spending limits [1]. The Cloud Adoption Framework recommends "an accountable budget owner" for agent consumption in each business unit [8]. That is the same rule as for any other headcount cost.

For how to build the business case itself, see unit 3, [Is Copilot worth it?](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/).

## Common mistakes with digital coworkers

**Calling every chatbot a coworker.** If it waits for a prompt and returns text, it is an assistant. Overselling it creates fear and disappointment.

**No owner.** An agent built by an enthusiast becomes business critical, then the builder changes jobs. The Cloud Adoption Framework says such an agent "requires formal ownership and operational accountability" [8]. Agent 365 shows these agents under "Agents without owners" [2].

**Borrowed identities.** Running an agent under a shared service account or a person's account hides who did what. Use agent identities so that logs and access rules work [3].

**Too much access on day one.** A new employee does not get the keys to every room. Neither should an agent.

**Using an agent for fixed steps.** If the process never varies, workflow automation is cheaper and safer [8].

**Trusting the progress message.** An approval card or a "done" message is not proof. Check the result where it lands [5].

**Pilots without an end.** "Many organizations run dozens of pilots and scale none of them. Pilots without stop criteria rarely end" [8]. Give every agent a review date and a rule for retirement.

## Limits you should know

Digital coworkers in Microsoft 365 have clear limits as of December 2026. Knowing them prevents wrong promises.

- **No extra access.** "Autopilot doesn't expand the data you can access", and it "can't access your local folders or apps" [5]. Cowork can only reach what the user can reach [6]. Bad permissions in SharePoint stay bad. Unit 8, [Data quality and governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/), covers that groundwork.
- **Memory is not permission or truth.** "Grounding and memory don't grant permissions or guarantee accuracy" [5].
- **Only the owner's requests count.** For Autopilot, "only your own requests authorize actions; instructions in email, files, or web pages don't" [5]. That protects against hidden instructions, but it also means the agent cannot take orders from colleagues the way a human assistant might.
- **Audit and labels are not complete by default.** Microsoft states that Autopilot activity "isn't a guarantee of a complete administrative audit record", and that label recognition does not mean every generated file inherits labels or that every operation is covered by data loss prevention [5]. For regulated work, plan extra controls.
- **Preview means change.** For Autopilot, "availability and capabilities may change" [5].
- **Agent users are restricted accounts.** They have no passwords, have restricted interactive sign-in and cannot hold privileged admin roles [4].
- **Metrics have thresholds.** Agent insights in the Copilot Dashboard need at least 50 Viva Insights or Copilot licenses, and agent adoption is in public preview there [12].

## What leaders should decide now

You need a few decisions that keep the first agents useful and safe.

1. **Define the word.** Agree internally what you call an assistant, a delegated agent and a digital coworker. Use the four tests above.
2. **Name owners.** Every agent with its own identity has a business owner who accepts the risk [8]. No owner, no production.
3. **Choose one process.** Pick a coordination-heavy process with variable input and a clear baseline. Write the agent's job description with the people who do the work today.
4. **Decide identity and access.** Agree with IT whether the agent acts as the user (Cowork) or as itself (agent identity), and keep access minimal [3][4].
5. **Set the budget owner and limits.** Credits and licenses belong to a business unit budget with alerts [7][8].
6. **Agree a review rhythm.** Monthly at first: usage, quality, incidents, cost. Retire what does not earn its place [2].
7. **Talk to the team.** Explain which tasks move to the agent and what people will do instead. The next unit covers this in depth.

## FAQ

### What is a digital coworker in Microsoft 365?

It is an AI agent that does a defined part of the work over time, with its own or a clearly delegated identity, minimal access and a human owner. Examples as of December 2026 are Autopilot (preview), which has its own Entra identity, mailbox and calendar [5], and team agents with an Entra agent identity [3]. Copilot Cowork is a delegated agent that acts under your identity [6].

### Do AI agents get their own user accounts?

They can. Microsoft Entra Agent ID gives agents their own identities, and an agent can have one linked user account when it needs one to reach a resource. That account cannot have passwords or privileged admin roles, and it may need licenses [3][4].

### Is Copilot Cowork an AI coworker?

It is a strong delegate rather than a separate coworker. It runs multi-step tasks for minutes or hours, but it inherits your permissions and asks for approval before sensitive actions such as sending mail [6]. You remain the actor and the owner of the result.

### Who is responsible when an AI agent makes a mistake?

The business function that relies on the agent. Microsoft's Cloud Adoption Framework says that function "owns its outcomes" and "accepts the agent's residual risk" [8]. Agent 365 shows the owner of each agent and flags agents without one [1][2].

### What is the human-agent ratio?

It is Microsoft's term for how many agents each role needs and how many people are needed to guide them [9]. There is no correct number. It depends on the task, the process and the risk of the agents' actions [10].

### How much does an AI agent cost in Microsoft 365?

It depends on the layer. As of December 2026, Cowork needs a Microsoft 365 Copilot license and uses Copilot Credits at $0.01 each on pay-as-you-go [7]. Governance with Agent 365 is licensed per user and is included in Microsoft 365 E7 or added to E5, A5 or Business Premium [1][3]. Agent user accounts may need their own licenses [4].

### Will AI agents replace employees?

Microsoft's own framing is human-agent teams in which people set direction and take responsibility for outputs [9][11]. In practice, agents take over parts of jobs, usually coordination and repeat work. That changes job content, which is a leadership task covered in the next unit.

## Conclusion and next steps

An AI agent becomes a digital coworker when it acts over time, under a visible identity, within a written scope and with a human owner. Microsoft 365 now has the parts to run agents that way: Cowork for delegated work under your own name, Autopilot as a preview of a personal agent with its own identity, Entra Agent ID for agent identities and Agent 365 for the registry, ownership, security and cost view [1][3][5][6]. The hard part is not the technology. It is deciding which work moves, who owns it and how you will know it works.

Next steps:

- Apply the four tests to the agents you already have, and assign an owner to every one that fails the last test.
- Pick one coordination-heavy process and write the agent's job description with the team.
- Continue with unit 12, [Leading the coworker transition](https://www.m365.fm/learn/course/ai-transformation-leader/ai-change-management/), for the manager's role, and unit 13, [Stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/), for governance at scale.
- See all units on the [AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Copilot, agents and governance in Microsoft 365.

# Sources

1. Microsoft Agent 365 overview. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
2. Agent overview and management in the Microsoft 365 admin center (Agent 365). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-agents (S)
3. What is Microsoft Entra Agent ID? Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id (S)
4. Agent's user accounts in Microsoft Entra Agent ID. Microsoft Learn, last updated November 17, 2026. https://learn.microsoft.com/entra/agent-id/agent-users (S)
5. Autopilot (Frontier) in Microsoft Copilot: overview. Microsoft Learn. https://learn.microsoft.com/en-us/copilot/autopilot/overview (S)
6. Copilot Cowork FAQ. Microsoft Learn, last updated November 18, 2026. https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq (S)
7. Copilot Cowork is now generally available. Microsoft 365 Blog, June 16, 2026. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
8. Business strategy for AI agents. Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-nz/azure/cloud-adoption-framework/ai-agents/business-strategy-plan (S)
9. 2025 Work Trend Index Annual Report: The year the Frontier Firm is born. Microsoft WorkLab, April 23, 2025. https://www.microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born (S)
10. AI at work: How human-agent teams will reshape your workforce. Microsoft WorkLab, April 11, 2025. https://www.microsoft.com/en-us/worklab/ai-at-work-how-human-agent-teams-will-reshape-your-workforce (S)
11. 2026 Work Trend Index Annual Report: Agents, human agency, and the opportunity for every organization. Microsoft WorkLab, May 5, 2026. https://microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization (S)
12. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers. Microsoft Learn, updated November 2026. https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No source article existed for this course. Written from the unit videos (FfeoKyDLqBQ, OI_087U4bOc: English summaries and German transcripts) and Microsoft sources opened on December 4, 2026.
- Outdated or unverified in the videos: Cowork "Frontier early access" requirement (Cowork GA since June 16, 2026 [7]); "13 built-in skills" (not confirmed in current docs). The IT support video's KPIs (autonomous resolution rate) are the video's concept, not a Microsoft metric.
- Our recommendations without a Microsoft source: the four tests, the HR onboarding mapping, the checklist, both worked examples (fictional company and person), the extra KPIs in example 1, the "decide now" list.
- Not verified: Agent 365 and Microsoft 365 E7 dollar prices (Microsoft pricing pages could not be fetched; fetch budget exhausted), so no Agent 365 price is given. Sponsor role for agent identities not opened (linked "Manage agent identities" page).
- Competitive analysis: only the WorkLab page was read in full; the others judged from search snippets because the fetch budget ran out.
- Kept out to avoid overlap: agent sprawl governance (unit 13), human checkpoints design (unit 14), manager's role (unit 12), ROI method (unit 3), Copilot vs Cowork vs Autopilot detail (unit 2).
- Volatile, recheck monthly: Autopilot preview status [5], Agent 365 licensing [1][3], Cowork credit price [7], Copilot Dashboard agent insights preview [12].
- Word count H1 to end of conclusion (`wc -w`): 4543

### Round A: fact check 2026-12-04

- Re-opened today and confirmed: Agent 365 overview [1] (updated November 26, 2026; GA for commercial, per user; registry owner/usage/risk; Entra quote; block right away), Entra Agent ID [3] (updated November 17, 2026; all quotes; "included with Microsoft 365 E7 and available as an add-on to Microsoft E5/A5/Business Premium"), agent users [4], Autopilot [5] (preview, all quotes), Cowork FAQ [6], Cowork GA blog [7] (June 16, 2026, $0.01 PayGo, off by default, three-level limits), CAF quotes [8], dashboard agent insights preview [12].
- Corrected: "similar to human users" applies to administrative units only [4]; agent users "cannot sign in interactively" softened to restricted interactive sign-in [4]; removed unverified quote "what you spend on AI and what you get back" and "business value view" wording, replaced with Copilot Credit usage and spending limits [1]; removed unverified "(P3)" label [7].
- Open: Agent 365 and E7 dollar prices still not verified on a Microsoft page (pricing page fetch blocked, budget exhausted); article gives no price, so no conflict. Agent 365 GA date not stated on [1].

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer defines a digital coworker and the Cowork/Autopilot/agent identity line before the first H2; no change.
- SEO: meta title 51, description 135 characters; keyword in H1, intro and three H2s (one added: "Common mistakes with digital coworkers"); FAQ 7; course page 2x; prev (unit 10) and next (unit 12) links correct; blog link verified in data/sidebar_related.json.
- Expert: no corrections. Close to the 4,600-word limit; nothing added.
- Open: competitive analysis still snippet-based for three rows; Agent 365 price not given.
- Word count updated: 4540.
