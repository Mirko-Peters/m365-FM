# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Incident Response: A Leader's Playbook for Copilot (53 characters) |
| Meta description | AI incident response for Copilot and agents: what counts as an incident, how to contain it in the first hour, investigate in Purview and clean up. (146 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/ |
| Main keyword | AI incident response |
| Search intent | Informational and practical: "Something went wrong with Copilot or one of our agents. What counts as an AI incident, who does what in the first hour, and how do we clean up?" Audience: business and IT leaders, CIOs, CISOs, heads of service and compliance |
| Secondary keywords | AI incident response plan, Copilot incident response, agent incident, block Copilot agent, disable agent identity, Copilot audit log, Purview DSPM for AI investigation, AI incident severity, AI tabletop exercise |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4594 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI incident response plan generative AI copilot". The results are security vendor blogs, a few public sector templates, an IAPP article, a runbook on DZone, a coalition PDF and Microsoft's Zero Trust design pattern "Incident response for AI systems".

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn, "Incident response for AI systems" (Zero Trust) | clear staged remediation (first hour, first 24 hours, days to weeks), AI-specific severity | written for model and platform teams; no Microsoft 365 admin paths, no business roles |
| Security vendor blogs (SC World, BigPanda and others) | general advice to add AI to the IR plan | generic, often about using AI for incident response rather than responding to AI incidents |
| Public sector templates and forms | a form you can copy | no product steps; no cleanup guidance |
| Community playbooks and runbooks | detailed checklists | written for engineers; unclear status and sources |

**Gaps this article fills:** a leader's definition of an AI incident in Microsoft 365, a severity model weighted by business context, a first-hour containment menu with the real switches (Microsoft 365 admin center, Microsoft Entra, Copilot Studio data policies, Purview DLP), the evidence trail in Purview, the cleanup after the incident, and a worked example built on an email-to-case agent. Governance design stays in unit 16, human checkpoints in unit 14, the EU AI Act in unit 15, daily agent operations in unit 20.

---

# AI Incident Response: What to Do When Copilot or an Agent Goes Wrong

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** AI incident response is your normal incident process plus three additions: AI-specific harm categories, severity weighted by who was affected and where, and staged cleanup because you cannot prove a fix to a probabilistic system with one test [1]. In Microsoft 365 the first hour means stopping the agent or the data path (block the agent, disable its identity, tighten a data policy), not finding the root cause [1][3][4]. Then you investigate with the Purview audit log, eDiscovery and DSPM [2], fix at the source and watch before you close.

> **Key takeaways**
> - An AI incident is any event where Copilot or an agent causes harm or could have: a wrong action, an exposed document, a bad answer to a customer, a manipulated agent.
> - Severity depends on context. A wrong answer about lunch hours is not the same as a wrong answer about a contract or a medical claim [1].
> - Microsoft's own guidance: at least one containment action should run within 60 minutes of declaring the incident, without waiting for the root cause [1].
> - The switches exist: block or delete an agent in the Microsoft 365 admin center [3], disable an agent identity or block all agent sign-ins with Conditional Access in Microsoft Entra [4], restrict connectors and triggers with Copilot Studio data policies [5].
> - Purview captures Copilot prompts, responses and referenced files in the unified audit log and makes them searchable in eDiscovery [2]. Check before the incident that your retention settings keep them long enough.
> - Clean up in stages and set a watch period after each stage [1]. Close the incident only when the watch period is quiet.

> **About this unit:** This is unit 17 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers the anatomy of an AI incident and how to clean up. The previous unit explains [where Copilot is really governed](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/). The next unit is about [choosing AI platforms and buying solutions](https://www.m365.fm/learn/course/ai-transformation-leader/ai-platform-selection/).

## Why AI incidents need their own playbook

Most companies have a security incident process. It assumes a defect in code that a patch fixes and a replay proves fixed. Microsoft's Zero Trust guidance says it plainly: "Traditional incident response assumes deterministic systems" [1]. Copilot and agents are not deterministic. The same prompt can produce different answers. A fix that works on ten test prompts can fail on the eleventh.

The same guidance names four properties that make AI incidents different [1]:

1. **Taxonomy gaps.** Many AI harms do not fit the classic security buckets of confidentiality, integrity and availability. A hallucinated price quote, a biased screening decision or an agent tricked through a prompt in an email are not "malware" or "data breach" in the classic sense. If you file them as "other", you lose the severity signal.
2. **Context-dependent severity.** Microsoft's example: inaccurate medical guidance is a very different risk from inaccurate trivia [1]. The same defect can be harmless in one agent and serious in another.
3. **Ambiguous root cause.** Bad behavior can come from the model, the instructions, the retrieved documents and the user's prompt together. Investigation may narrow the factors without finding one defect [1].
4. **Telemetry gaps.** Standard security monitoring does not see odd answers. It sees sign-ins and file access. You need signals such as a spike in user complaints or a sudden change in answer patterns [1].

AI also scales mistakes. A gap in a safety classifier "can produce thousands of harmful outputs before any reviewer sees the first one" [1].

The fundamentals still apply: ownership, containment before investigation, safe escalation and clear communication [1]. You extend the process, not replace it.

## What counts as an AI incident in Microsoft 365

A working definition: *an AI incident is any event in which an AI system (Copilot, an agent, a flow that uses AI) caused harm, or would have caused harm without luck or a human catching it.* Near misses count: they are the cheapest lessons.

The following categories cover most real cases in a Microsoft 365 and Dynamics 365 estate. Add them to your incident classification, as Microsoft recommends [1].

| Category | Typical example | First question |
|---|---|---|
| Oversharing through AI | Copilot quotes a salary file that was shared with "everyone" by mistake | Who could see the source, and who saw the answer? |
| Wrong or harmful output | An agent tells a customer a claim is covered when it is not | Did the answer leave the company or cause a decision? |
| Wrong action | An agent closes cases, sends emails or updates records it should not touch | Which records changed, and can we reverse them? |
| Manipulation | A prompt hidden in an email or document makes an agent ignore its instructions | Which inputs reached the agent, and what did it do with them? |
| Rogue or unknown agent | An agent built by a department connects to a system nobody approved | Who owns it, and what can its identity reach? |
| Runaway cost or load | An autonomous agent loops and burns Copilot Credits or floods a mailbox | How fast is it consuming, and what does it trigger? |
| Policy or legal breach | AI used for a decision that your policy or the law reserves for people | Which decisions were affected, and who must be told? |

**Oversharing is usually not an AI bug.** Copilot answers with the user's permissions. The root cause is often a sharing link or site permission that was wrong long before Copilot arrived, which makes [data governance (unit 8)](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/) incident prevention.

**Wrong actions are more serious than wrong answers.** An action has already happened, so your plan must cover reversal. Unit 14 explains how to put [human checkpoints into agent flows](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/) so that fewer incidents reach this stage.

## The anatomy of an AI incident: six phases

The phases follow the classic incident lifecycle, adapted with Microsoft's staged remediation model [1].

| Phase | Goal | Typical time | Who leads |
|---|---|---|---|
| 1. Detect and report | Someone notices and says so | minutes | anyone; service desk records it |
| 2. Triage and declare | Classify, rate severity, name an owner | first 30 minutes | incident manager |
| 3. Contain | Stop the harm from growing | first hour | platform admins, agent owner |
| 4. Investigate | Reconstruct what happened and who was affected | first 24 hours to days | security, compliance, agent owner |
| 5. Remediate and recover | Fix at the source, restore data, inform people | days to weeks | agent owner, data owners |
| 6. Learn and close | Watch period, review, update controls | weeks | incident manager, AI governance board |

### Phase 1: detect and report

AI incidents are often reported by people, not tools: a customer complains, or an employee is surprised by a document in a Copilot answer.

Make reporting easy and safe:

- Give every agent a visible "report a problem" path routed to the service desk.
- Tell employees that reporting a surprising answer is welcome [1].
- Watch the signals that tools can give you. Purview DSPM shows sensitive interactions per AI app, risky AI usage and unethical AI interactions [2]. Insider Risk Management has a Risky AI usage policy template that detects prompt injection attacks and access to protected materials, and its insights appear in Microsoft Defender XDR [2]. Copilot Studio agent activity can be monitored and alerted on through Microsoft Sentinel [5].

### Phase 2: triage and declare

Declare early; you can always downgrade. Triage answers four questions:

1. **What kind of incident is it?** Use the categories above.
2. **Is it still happening?** An agent that keeps running keeps causing harm.
3. **Who is affected?** Customers, employees, a regulator, a partner?
4. **How bad is it in this context?** Use a severity model that weighs domain and population, not only the number of records [1].

A simple severity model for leaders:

| Severity | Example | Response |
|---|---|---|
| Low | Internal agent gives a wrong but harmless answer; caught by the user | fix in the normal backlog, log as near miss |
| Medium | Internal oversharing of non-regulated data; wrong field values in a few records | contain within a day, owner fixes, review in the governance board |
| High | Customer-facing wrong answers or actions; personal data exposed internally; autonomous agent acting outside its scope | contain within one hour, incident manager, legal and communications informed |
| Critical | Personal or regulated data leaves the company; decisions about people affected; financial or safety harm | contain immediately, executive sponsor, legal assessment of notification duties |

Bring legal in early for high and critical incidents. Some incidents trigger reporting duties, for example under data protection law. If you run AI systems that fall under the EU AI Act, read [unit 15 on the EU AI Act](https://www.m365.fm/learn/course/ai-transformation-leader/eu-ai-act-compliance/) for what that law expects. This article does not repeat it.

### Phase 3: contain in the first hour

Microsoft says: contain first. At least one containment action should be possible within 60 minutes of declaring the incident, without waiting for the root cause [1]. Its first stage is "immediate containment" in the first hour: block known bad inputs, activate content filters, restrict access [1].

Microsoft 365 has real switches. Pick the smallest one that stops the harm.

| Switch | Where | Effect | Good for |
|---|---|---|---|
| Block an agent | Microsoft 365 admin center > Agents > All agents > select agent > Block | prevents use across the organization; for Agent Builder and Copilot Studio agents it affects Copilot and other host apps, for SharePoint or Foundry agents only Copilot Chat [3] | one faulty agent |
| Uninstall an agent | Agents > All agents > Registry > select installed agent > Uninstall | removes it from Copilot and host apps such as Outlook and Teams [3] | an installed partner or Microsoft agent |
| Stop a Foundry agent | select the Foundry agent > Stop (needs the Azure AI Owner role) | deallocates the Azure compute [3] | a pro-code agent that keeps running |
| Disable an agent identity | Microsoft Entra admin center > Entra ID > Agents > Agent identities > Disable | the agent can no longer get tokens or authenticate; the identity and metadata stay [4] | an agent that acts with its own identity |
| Block all agent sign-ins | Conditional Access policies that block agent identities, agents acting as users and users signing in to agents [4] | a reversible, tenant-wide hold on agent authentication [4] | a wide incident with unclear scope |
| Tighten data policies | Power Platform admin center data policies for Copilot Studio | govern knowledge sources, connectors, HTTP requests, channels and triggers [5] | an agent class that misuses a connector or trigger |
| Block Copilot processing of sensitive content | Purview DLP policy with the Microsoft 365 Copilot and Copilot Chat location | restricts processing of prompts with sensitive information types or files with specific labels [2] | oversharing of labeled or sensitive data |

Three cautions from the Microsoft pages:

- **Blocking an agent does not block its tools.** Admin center actions apply only to the selected agent, not automatically to its plugin package, skills, shared MCP servers or connections. Those are managed under Agents > Tools [3].
- **Admin actions can fail.** If the Power Platform IP firewall is in active enforcement mode, admin center actions fail and are not applied to the agent; Microsoft says to run them through the Power Platform API instead [3]. Your runbook should check that the block took effect.
- **Disabling a blueprint in all tenants has side effects.** It can break agents in other tenants, and some Microsoft experiences may fall back to standard service principals without agent-specific controls [4]. Prefer the single identity or Conditional Access in report-only mode first, as Microsoft recommends for the policies [4].

Do not delete an agent as a containment step. Deletion is soft for 30 days and then permanent [3]. You may need the agent's configuration as evidence. Block first, decide about deletion after the review.

Also decide in the first hour whether staff take over a customer channel manually.

### Phase 4: investigate

Microsoft 365 gives you more evidence than most leaders expect, if it was switched on and kept long enough.

**The unified audit log.** Prompts and responses for Copilot are captured in the unified audit log, including how and when users interacted, the service where it happened and references to the Microsoft 365 files accessed during the interaction. If a referenced file has a sensitivity label, that is captured too [2]. You find this in the Audit solution in the Purview portal and in the AI activities tab of activity explorer [2].

**eDiscovery.** Because user prompts and responses are stored in a user's mailbox, eDiscovery can search them with the condition Type > Contains any of > Copilot activity, then export them or add them to a review set [2]. This matters when legal needs to see exactly what an agent told whom.

**DSPM.** Data risk assessments help you find and fix issues that could lead to oversharing, and the Microsoft 365 Copilot view includes "Assess and prevent oversharing of sensitive data" [2]. Use it to see whether the exposed file was a one-off or part of a pattern. Viewing the actual prompts and responses in activity explorer needs the Content Explorer Content Viewer role group [2], so decide in advance who gets it.

**Agent telemetry.** For Copilot Studio agents, invocation events, tool and action calls, policy enforcement decisions and runtime activity signals go through the Purview audit logging pipeline [5]. Maker audit logs in Purview show who changed the agent [5]. In Entra sign-in and audit logs, an `agentType` value other than `notAgentic` and the `agentSignIn` resource type show agent involvement [4].

**Business system history.** For agents that change records in Dynamics 365 or Dataverse, the record's audit history is your best evidence. Microsoft recommends enabling audit history for the Case Management Agent, for example [6]. If auditing was off, you will not be able to reconstruct which fields the agent changed.

Accept that the root cause may stay partly open. Microsoft warns that investigation may narrow contributing factors without isolating a single defect [1]. Document the factors and fix each one that you can.

### Phase 5: remediate and recover (the cleanup)

Microsoft's staged model has two more stages after the first hour [1]:

- **Expand and strengthen (first 24 hours).** Broaden the mitigation to related variants. If one prompt pattern tricked the agent, block the family of patterns. If one site overshared, check the sites with the same template or owner.
- **Fix at the source (days to weeks).** Change the instructions, the knowledge sources, the permissions, the connector set or the model. Microsoft is explicit: use allow and block lists "as triage tools, not durable solutions" [1].

Cleanup in Microsoft 365 usually has four tracks:

| Track | Typical work | Owner |
|---|---|---|
| Data | remove broad sharing links, fix site permissions, apply sensitivity labels, archive stale content | data or site owner, with IT |
| Agent | narrow instructions and scope, remove a risky connector or action, add an approval step, re-test | agent owner |
| Records | reverse wrong updates, reopen wrongly closed cases, correct customer records | process owner |
| People | inform affected customers or employees, brief the service team, update training | business owner, communications |

Two cleanup details are often forgotten:

- **Copilot answers are retained too.** Prompts and responses can be retained or deleted by retention policies with the Microsoft Copilot Experiences location, and the longest applicable retention wins [2]. If an answer contained sensitive data, involve compliance before anyone tries to delete it. Deleting evidence during an incident is a second incident.
- **Ownership gaps.** Many agents are orphaned when the maker leaves. The admin center lets an IT administrator assign a new owner for Agent Builder and Copilot Studio agents; the previous owner then loses all access [3]. Make sure every agent that comes out of an incident has a named owner. Unit 13 on [stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/) covers the inventory side.

### Phase 6: learn and close

Do not close when the fix is deployed. Microsoft recommends watch periods after each stage with explicit closure criteria, because "non-deterministic behavior cannot be verified through a single test pass" [1]. In practice:

- Define what "quiet" means: for example, no repeat complaints and no matching DSPM alerts for 14 days, and a test set of 50 varied prompts passing.
- Run the review without blame.
- Update the controls: a new data policy, a new DLP rule, a new approval step, a new test prompt in the agent's evaluation set.
- Report to the AI governance board. One page: what happened, impact, cause factors, fixes, open risks.

## Roles: who does what

AI incidents cross the boundaries of IT, business and legal. Name the roles before the first incident. Microsoft recommends pre-established channels across security, engineering, legal, ethics, communications and support, tested through exercises [1].

| Role | Responsibility in an AI incident |
|---|---|
| Incident manager | declares, coordinates, keeps the timeline, decides on escalation |
| Agent owner | knows the agent's purpose, instructions, sources and actions; implements fixes |
| Platform admin (Microsoft 365, Power Platform, Entra) | runs the containment switches; checks they took effect |
| Security operations | correlates signals in Defender and Sentinel; checks for attack patterns |
| Compliance and privacy | Purview audit, eDiscovery, retention; assesses notification duties with legal |
| Legal | contracts, regulators, customer liability |
| Business owner | decides on manual fallback, customer communication, restart |
| Communications | internal and external messages |

Many plans miss one duty: protect the responders who review harmful AI output, with rotation, breaks and peer mentoring [1].

## Worked example: the email-to-case agent that went too far (illustrative)

The video of this unit tells the story of a chaotic shared service mailbox as a noir crime scene. Three agents clean it up: a "case scanner" that reads emails and attachments and creates structured cases, a "traffic controller" that routes cases by rules, skills and capacity, and a "shadow operator" built in Copilot Studio that drafts replies from the knowledge base. Human agents become editors who review and send. The video recommends a staged rollout: scanner first, then routing, then drafting.

That staged rollout is good incident prevention. Here is what can happen when a company skips it.

**Setup.** An insurance company switches on the Case Management Agent in Dynamics 365 Customer Service. It creates cases from incoming emails and updates case fields autonomously under case update rules [6]. The admin creates one update rule without conditions, so it applies to all channels [6], and ticks "Allow AI agent to override human edits during autonomous updates" [6] because representatives "forget to update fields". A Copilot Studio agent drafts replies.

**Detection (Monday 09:40).** A team lead notices that several flood claims marked "priority" by representatives are now "normal". A broker calls because a reply promised a callback "within five days" for an urgent claim.

**Triage (10:05).** Category: wrong action, plus wrong output to customers. Severity: high, because customers are affected and claim handling may be delayed. Incident manager named, legal informed.

**Containment (10:30).** The Customer Service admin deactivates the case update rule, so the agent stops autonomous updates; with no update rules the agent does not update fields on its own [6]. The Copilot Studio drafting agent is blocked in the Microsoft 365 admin center [3]. The team checks that the block took effect. Representatives handle the claims inbox manually for the day.

**Investigation (Monday and Tuesday).** Dataverse audit history shows that the agent overwrote the priority field on 310 cases since Friday. The emails that caused the change used the word "routine" in a forwarded thread. The drafting agent took its callback promise from an outdated knowledge article. Root cause factors: a rule without conditions, override of human edits switched on, a stale knowledge source, no shadow phase.

**Cleanup (Tuesday to the following week).** Priority restored on the 310 cases from audit history. Affected brokers called. The stale article removed and the knowledge source narrowed. The update rule rebuilt with conditions per channel, override of human edits switched off. Before reactivation, the team runs the agent in shadow mode, a preview feature that shows predicted changes on live cases "without sending emails or updating records" [6], and checks the prediction match in a simulation report [6]. Note that shadow mode and simulations consume credits like normal predictions [6].

**Close (three weeks later).** After a quiet 14-day watch period, the governance board adds a rule: no autonomous field updates without a shadow phase and a named owner.

## The AI incident readiness checklist

Run through this list with your security, compliance and platform owners before the first incident.

**Detection**

- [ ] Every agent has a visible way to report a problem.
- [ ] DSPM, Insider Risk Management (Risky AI usage) and Sentinel alerts for agents are configured and someone reads them [2][5].
- [ ] The service desk has an "AI incident" category and the severity model above.

**Containment**

- [ ] Admins know where to block, uninstall or stop an agent and have the roles to do it [3].
- [ ] Conditional Access policies to block agent authentication exist in report-only mode, ready to enforce [4].
- [ ] The runbook includes a check that the block worked, including the Power Platform API route [3].
- [ ] Each customer-facing agent has a documented manual fallback.

**Evidence**

- [ ] Purview audit is on, and Copilot retention covers your investigation window [2].
- [ ] Dataverse auditing is on for tables that agents change [6].
- [ ] It is decided who may view prompts and responses (Content Explorer Content Viewer) [2].

**People and process**

- [ ] Roles and deputies are named, including legal and communications.
- [ ] Every agent has a named owner [3].
- [ ] At least one AI-specific tabletop exercise per year, as Microsoft recommends [1].
- [ ] Responder well-being is part of the plan [1].

## Common mistakes

- **Containing late, closing early.** Harm grows while the team looks for the root cause, and one passing test proves little. Contain first, close after a watch period [1].
- **Treating oversharing as a Copilot bug.** Blocking Copilot hides the symptom. The broad link or permission is still there for anyone who searches. Remove it first.
- **Deleting the agent or forgetting its tools.** Deletion loses evidence; a block leaves connections and MCP servers in place [3].
- **No audit trail in the business system.** Without Dataverse auditing you cannot reverse what an agent changed [6].

## Limits and licensing as of December 2026

- **Purview features need the right licenses.** Audit (Standard), which includes Copilot interactions, and eDiscovery (Standard) come with Microsoft 365 E3 and Business plans. eDiscovery (Premium), Insider Risk Management, communication compliance and DLP that stops Copilot from processing labeled files need E5-tier licenses or Purview add-ons [7]. DSPM for AI covers Copilot and agents for Copilot-licensed users; non-Microsoft AI apps need pay-as-you-go billing [8].
- **Conditional Access** for agent identities requires Microsoft Entra ID P1 [4]. Disabling agent identities needs at least the Agent ID Administrator role [4].
- **Admin center coverage differs by agent type.** Blocking a SharePoint or Foundry agent affects only Microsoft Copilot Chat [3]. Know which control works for which agent.
- **Shadow mode for the Case Management Agent is in preview** [6].
- **Copilot Studio telemetry and Customer Lockbox.** Copilot Studio security audit telemetry is processed by the Purview audit pipeline, and Customer Lockbox protections do not apply to it [5]. Tell your compliance team.

## FAQ

### What is an AI incident?

An AI incident is an event in which an AI system such as Copilot or an agent caused harm or nearly did. Examples are exposed confidential data, wrong answers to customers, wrong actions in business systems, manipulated agents and runaway agents. Near misses count too.

### How do I stop a Copilot agent immediately?

In the Microsoft 365 admin center, go to Agents > All agents, select the agent and choose Block. That prevents use across the organization for Agent Builder and Copilot Studio agents [3]. If the agent uses its own identity, you can also disable that identity in Microsoft Entra so it can no longer get tokens [4]. Check that the action took effect.

### Can I see what Copilot told a user?

Yes, if auditing and retention are in place. Copilot prompts and responses are captured in the unified audit log and stored in the user's mailbox, so eDiscovery can find them with the "Copilot activity" condition [2]. Viewing them in DSPM needs a specific role group [2].

### What should an AI incident response plan include?

AI-specific incident categories, a severity model weighted by context, a containment menu that can act within an hour, evidence sources, named roles across IT, legal and business, staged remediation with watch periods, and a yearly AI tabletop exercise [1].

### Who should be on an AI incident response team?

An incident manager, the agent owner, platform admins, security operations, compliance, legal, the business owner and communications. Name deputies and agree on channels before the first incident [1].

### How is AI incident response different from a security incident response?

It adds AI harm categories such as wrong answers and manipulated agents, rates severity by context and accepts a partly open root cause. Because AI output varies, you fix in stages and close after a quiet watch period [1].

## Conclusion and next steps

Any company with Copilot and a handful of agents will have AI incidents. Preparation separates a bad week from a crisis: a shared definition, a context-aware severity model, switches admins can pull within the hour, evidence that is still there, and a cleanup that fixes the source and then watches.

Your next steps:

1. Add the AI incident categories and the severity model to your service desk this month.
2. Ask your platform admins to show you, live, how they would block an agent and disable its identity. Time it.
3. Check with compliance that Purview audit and Copilot retention cover your investigation window.
4. Turn on audit history in every business system that agents write to.
5. Schedule an AI tabletop exercise: one made-up incident, 90 minutes, and for each step write down the decision, the person, the switch and the time.

The next unit moves from risk to sourcing: [how to choose between AI platforms and buy solutions](https://www.m365.fm/learn/course/ai-transformation-leader/ai-platform-selection/), including what the Microsoft Marketplace offers. For daily care of agents after go-live, see [unit 20 on running Copilot agents](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agent-operations/). The full course with the final test is on the [AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Dates are the "last updated" dates shown on the pages.

1. Incident response for AI systems (Zero Trust design pattern; last updated April 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-ca/security/zero-trust/sfi/incident-response-ai-systems (S)
2. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
3. Governance and lifecycle actions for agents available in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-actions?view=o365-worldwide (S)
4. Disable agent identities in your tenant, Microsoft Entra Agent ID (last updated November 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/disable-agent-identities (S)
5. Security and governance, Microsoft Copilot Studio (last updated November 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance (S)
6. Set up Case Management Agent for case creation and update, Dynamics 365 Customer Service (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/set-up-autonomous-case-agents (S)
7. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
8. Considerations for deploying Microsoft Purview Data Security Posture Management for AI (classic; last updated May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-microsoft-purview-considerations (S)

# Editorial notes

- Facts to recheck before publishing: admin center block scope per agent type and the IP firewall note (actions fail and are not applied) [3]; Entra Agent ID roles and Conditional Access policy set [4]; Case Management Agent override setting and shadow mode preview status [6].
- Copilot Studio agent quarantine (Power Platform API and PowerShell) was not verified: the release plan page could not be opened (web fetch budget exhausted), so the article does not mention quarantine. Add it after verification.
- Purview licensing per feature: verified in Round A against the Purview service description [7] and DSPM for AI considerations [8].
- The Microsoft Security blog post "Incident response for AI: same fire, different fuel" (April 15, 2026) appeared in search but could not be opened; not cited.
- Video flag: the unit video (4uJa8vDWu-c) is about AI customer service automation in Dynamics 365, not incident response. It is used as the setup of the worked example. Its "shadow operator" is a Copilot Studio drafting agent; Microsoft's "shadow mode" for the Case Management Agent is a different, preview feature. The video names no license or credit costs; the article adds that shadow mode consumes credits [6].

## Review log

### Round 1: draft 2026-12-04

- Written without a pre-written source article, from Microsoft Learn research and the English video summary.
- Opened today: [1] to [6].
- Word count (`wc -w`, H1 to end of conclusion): 4577.
- Internal links: course page (3x), unit 16 (previous), unit 18 (next, 2x), units 8 (mentioned), 13, 14, 15, 20; author entity.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Reopened today: [2], [3], [4]; added [7] Purview service description and [8] DSPM for AI considerations (both opened).
- Fixed: IP firewall behavior. The admin center actions "fail and aren't applied" [3]; the page does not call it silent. Wording changed in the containment cautions.
- Fixed: the licensing bullet now names which Purview features need E5-tier or add-ons and which come with E3/Business [7][8].
- Verified unchanged: block scope per agent type, Foundry Stop and Azure AI Owner, 30-day soft delete, owner reassignment, Tools scope [3]; Agent ID Administrator, Entra ID P1, three CA policies, report-only, blueprint side effects, agentType/agentSignIn [4]; DLP and retention location names, Copilot activity condition, Content Explorer Content Viewer [2].
- Word count (`wc -w`, H1 to end of conclusion): 4571.
- Not reopened (fetch budget exhausted): [1], [5], [6]. Quarantine still omitted; [3] only links a Power Platform API quarantine page.
- DSPM for AI page is the classic experience, being replaced by the new DSPM; check the new experience's licensing before publishing.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "AI incident response"; keyword in H1, intro and H2s. Meta title 53, description rewritten to lead with the keyword (146 characters). Prev (unit 16) and next (unit 18) links correct; course page 2x in the article.
- FAQ had only 4 questions; added "Who should be on an AI incident response team?" and "How is AI incident response different from a security incident response?" [1].
- Expert: oversharing mistake now says to remove the broad link or permission first; merged repeated common mistakes; unit 8 mention now linked.
- Cuts to stay under the cap: repeated phrases in phase 3, the checklist intro and the worked example's closing line.
- Editorial note on the IP firewall corrected (no longer called silent).
- Word count (`wc -w`, H1 to end of conclusion): 4594.
