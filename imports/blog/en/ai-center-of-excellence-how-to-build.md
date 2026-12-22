---
title: "AI Center of Excellence: How to Build One for Microsoft AI"
summary: "How to build an AI Center of Excellence in 5 steps: sponsor, leader, team, placement and operating model, plus roles and risk lanes for Copilot and Foundry."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [ai-center-of-excellence, ai-governance, responsible-ai, copilot-adoption, microsoft-foundry, shadow-ai]
video: j8bSsfW1A5M
video_title: "How to Build a Microsoft AI Center of Excellence (COE)"
video_date: 2026-12-05
keypoints:
  - "Microsoft's Cloud Adoption Framework defines an AI CoE as an internal team of experts that drives valuable AI outcomes and prevents fragmented or ungoverned AI adoption."
  - "The Cloud Adoption Framework lists five setup steps: secure executive sponsorship, appoint a leader, assemble the team, decide placement and define the operating model."
  - "Microsoft recommends building the AI CoE on existing teams, such as a Cloud Center of Excellence, and a standalone AI team only if they can't support AI or critical risks exist."
  - "Microsoft recommends a centralized AI CoE for early adoption and a shift to an advisory group that sets guardrails as AI adoption matures."
  - "Microsoft 365 Copilot only surfaces organizational data that the signed-in user has at least view permissions to access, so existing oversharing becomes visible faster."
  - "Microsoft's six responsible AI principles are fairness, reliability and safety, privacy and security, inclusiveness, transparency and accountability."
faq:
  - q: "Does an AI Center of Excellence have to approve every Copilot prompt?"
    a: "No. A CoE focuses on AI that touches business processes, shared data, customer information or systems that can act. Everyday drafting and summarizing in Microsoft 365 Copilot should run on published guidance, not on individual approvals."
  - q: "Should the AI CoE build every AI solution itself?"
    a: "No. The CoE sets standards, shared services and reusable patterns, while business teams keep ownership of their problem and outcome. Microsoft's guidance warns against a gatekeeper model that blocks work and recommends an advisory group that sets guardrails as adoption matures."
  - q: "How many people do you need to start an AI CoE?"
    a: "Microsoft does not set a minimum headcount. My rule of thumb: an executive sponsor, a program lead and named leads for business, security, data, platform and adoption. One person can cover two of these roles while the scope is small."
  - q: "Where should the AI CoE sit in the organization?"
    a: "Microsoft recommends building on existing teams rather than creating a standalone group. If you already run a Cloud Center of Excellence, add AI practices there. Create a separate AI team only if current teams can't support AI adoption or critical risks exist."
  - q: "When should an AI CoE move from a central team to an advisory model?"
    a: "Microsoft's guidance points to inflection points such as approval delays and knowledge bottlenecks where CoE experts can't support all teams. At that stage the CoE should set guardrails and move expertise into product, platform and enabling teams."
---

An AI Center of Excellence (AI CoE) is a cross-functional team and a repeatable process that decides which AI use cases to build, sets the guardrails for data and security, and scales what works. To build one, secure an executive sponsor, appoint a leader, staff it from existing teams, inventory current AI work and route new ideas through a risk-based intake.

## What is an AI Center of Excellence?

Microsoft's Cloud Adoption Framework describes an AI CoE as "an internal team of experts who drive successful and valuable AI outcomes" and says it "prevents fragmented or ungoverned AI adoption." Business teams bring the problem, the CoE brings standards and reusable patterns, and the business keeps ownership of the outcome.

An AI CoE is not a committee that reviews every prompt. It focuses on AI that touches business processes, shared data, customer information or systems that can act. For the broader discipline, see [AI governance](https://www.m365.fm/entity/ai-governance/) and the [AI Center of Excellence](https://www.m365.fm/entity/ai-center-of-excellence/) entity page.

## Why do organizations need an AI CoE now?

Organizations need an AI CoE once AI work spreads across several departments without a shared record of what exists. Copilot pilots, Copilot Studio agents, Power Automate flows and custom apps in Microsoft Foundry multiply quickly, and leaders lose sight of who owns each one and what data it reaches.

Typical symptoms are duplicate builds, agents whose builder changed roles, overly wide permissions and no evidence of business value. This is [shadow AI](https://www.m365.fm/entity/shadow-ai/), usually built by busy employees solving real problems. Agents raise the stakes because they can take actions through tools and flows.

## How do you build an AI Center of Excellence?

Microsoft's Cloud Adoption Framework lists five steps: secure executive sponsorship, appoint an AI CoE leader, assemble the team, decide where it sits and define the operating model. On placement, Microsoft recommends adding AI practices to existing teams, such as a Cloud Center of Excellence, and creating a standalone AI team only when current teams can't support AI adoption or critical risks exist.

### Which roles belong in an AI CoE?

An AI CoE needs a sponsor with authority, a lead who runs the process and named owners for business, risk and technology. Microsoft's guidance also names senior data scientists, machine learning engineers, AI governance experts, AI security specialists and AI operations professionals as team members. The table below is my recommended starting lineup, not a list from Microsoft.

| Role | Responsibility in the AI CoE |
|---|---|
| Executive sponsor | Provides budget and authority, settles priority conflicts |
| Program lead | Runs intake, reviews and the AI register |
| Business owners | Own the problem, the users and the outcome of each use case |
| Security and legal leads | Set data, access and compliance rules |
| Data and platform leads | Define approved data sources, architecture patterns and shared services |
| Adoption lead | Runs training, the champion network and feedback |

### Should the AI CoE be centralized or advisory?

Start centralized and move to an advisory model as adoption matures. Microsoft recommends a centralized AI CoE early on to consolidate expertise and foundational practices, because it ensures control and consistency. Later, the CoE replaces its gatekeeper role with an advisory group that sets guardrails and distributes AI expertise into product, platform and enabling teams. This shift only works once AI governance is embedded in platform operations. The signals to switch are approval delays, knowledge bottlenecks where CoE experts can't support all teams, and recurring priority debates between product teams and the CoE.

### What should the first 90 days look like?

My recommendation is a 30/60/90 plan:

- **Days 1 to 30:** inventory existing copilots, agents, flows and AI apps. Record owner, data sources, users and what each one can do. Unowned items come first.
- **Days 31 to 60:** pick two or three use cases with clear outcomes, assign risk levels, publish which tools people may use and capture a baseline before the pilot changes the work.
- **Days 61 to 90:** test controls, train champions, retire pilots that don't help and turn successful patterns into templates.

Keep paperwork small: an AI register, a risk checklist, a decision log, an architecture pattern, an adoption plan and a scorecard.

## How should an AI CoE sort use cases by risk?

An AI CoE should match the depth of review to the risk of the use case, so low-risk work moves fast and high-impact work gets proof before release. A one-page intake form is enough: the problem, the users, the target result, the data, whether the solution only answers or can act, and a named business owner.

| Review lane | Typical use cases | What the CoE requires |
|---|---|---|
| Light | Drafting, summarizing, brainstorming with human review and no sensitive data in the prompt | Published guidance, approved tool list, named owner |
| Standard | Agents grounded on departmental SharePoint content or shared business data | Intake form, data source review, least-privilege access, usage measures |
| Deep | Hiring, credit, health or regulated records, agents that update records or trigger workflows | Risk assessment, failure testing, including prompt injection, human approval points, monitoring and an owner who can stop it |

My rule of thumb: an agent moves up a lane whenever it gains a new data source, new users, another connected tool or more freedom to act, even if its name stays the same.

## Which Microsoft controls support an AI CoE?

The CoE decides the rules, and existing Microsoft services enforce them:

- **Microsoft Entra** manages identity, access and sign-in conditions for users and agents.
- **Microsoft Purview** sensitivity labels classify and protect data. Microsoft 365 Copilot, Microsoft 365 Copilot Chat and Copilot agents recognize these labels, and with encryption they return data only if the user has the EXTRACT usage right.
- **Microsoft Defender** adds threat signals and investigation.
- **Microsoft Foundry**, formerly Azure AI Foundry, lets you trace and evaluate agents and models and monitor them with built-in dashboards, which are in preview.

One fact changes many Copilot rollouts: Microsoft 365 Copilot only surfaces organizational data the user has at least view permissions to access. Copilot doesn't grant new access, but it surfaces overshared content faster. See [why Copilot turns oversharing into an urgent problem](https://www.m365.fm/community/u/mirko-p/blog/why-copilot-turns-oversharing-into-an-urgent-problem/) and [Copilot governance and guardrails](https://www.m365.fm/community/u/mirko-p/blog/copilot-governance-guardrails-permissions-policies/).

## How does an AI CoE apply responsible AI?

An AI CoE applies responsible AI by building Microsoft's six principles into each stage of the AI lifecycle: fairness, reliability and safety, privacy and security, inclusiveness, transparency and accountability. In practice the CoE maps the use case and data, measures quality and risk before release, fixes gaps with narrower permissions and operates the solution with monitoring and an owner who can pause it.

## How do you measure AI CoE success?

Measure behavior and outcomes, not license counts: repeat use in the targeted roles, time saved against the baseline, error rates, running cost and incidents. Champions in each department feed the CoE backlog.

Give the CoE the authority to stop use cases that don't improve the work. For the move from pilot to production, see [scale AI to production: 5 questions to ask first](https://www.m365.fm/community/u/mirko-p/blog/scale-ai-to-production-5-questions/).

## Sources

- [Establish an AI Center of Excellence (Cloud Adoption Framework, Microsoft Learn)](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/center-of-excellence)
- [Data, privacy, and security for Microsoft 365 Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [Learn about sensitivity labels (Microsoft Purview, Microsoft Learn)](https://learn.microsoft.com/en-us/purview/sensitivity-labels)
- [What is Microsoft Foundry? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/what-is-foundry)
- [Responsible AI principles and approach (Microsoft)](https://www.microsoft.com/en-us/ai/principles-and-approach)
