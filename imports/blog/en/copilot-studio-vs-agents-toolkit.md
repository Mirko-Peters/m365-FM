---
title: "Copilot Studio vs Agents Toolkit (Teams Toolkit): Which to Use?"
summary: "Copilot Studio vs Agents Toolkit, formerly Teams Toolkit: low-code agents with connectors and credits, or pro-code projects with your own models and hosting."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [copilot-studio, teams-toolkit, declarative-agent, custom-engine-agent, copilot-credits, copilot-extensibility]
video: UFLWTp9lSbs
video_title: "Microsoft 365 Copilot Studio vs Teams Toolkit: Which to Choose?"
video_date: 2026-10-28
keypoints:
  - "Microsoft 365 Agents Toolkit is the evolution of Teams Toolkit. It works in Visual Studio Code, Visual Studio and as a CLI."
  - "Copilot Studio is a graphical, low-code studio for agents and workflows with Power Platform connectors, environments and admin controls."
  - "Microsoft points to Agents Toolkit for lower-level control of declarative-agent projects, manifests and integrations, using JSON or TypeSpec."
  - "Declarative agents use Copilot's orchestrator and model with no extra hosting. Custom engine agents bring their own orchestration, models and hosting."
  - "Copilot Studio agents consume Copilot Credits, while custom engine agents built with code shift cost to your own models, hosting and APIs."
  - "Employee-facing Copilot Studio use is included for Microsoft 365 Copilot licensed users, but autonomous agent flow runs still consume credits."
faq:
  - q: "Is Teams Toolkit still available?"
    a: "Microsoft now calls it Microsoft 365 Agents Toolkit and describes it as an evolution of Teams Toolkit. Some install and documentation URLs still contain teams-toolkit. New projects should use the Agents Toolkit extension for Visual Studio Code, the Visual Studio workload or the CLI."
  - q: "Can I start in Copilot Studio and move to Agents Toolkit later?"
    a: "Not as a one-click conversion. Copilot Studio agents live in Power Platform environments, while Agents Toolkit works with code projects and app manifests. Treat a move as a rebuild: reuse the instructions, knowledge sources and test prompts, then recreate actions and authentication in the new project."
  - q: "Do end users see a difference between agents built with each tool?"
    a: "Usually not much. Both declarative agents from Agents Toolkit and agents published from Copilot Studio appear inside Microsoft 365 Copilot and apps like Teams. The differences are behind the scenes: orchestration, hosting, governance and billing."
  - q: "What is Work IQ Dev Tools and does it replace Agents Toolkit?"
    a: "Work IQ Dev Tools is Microsoft's default professional-developer path for supported plugin scenarios, including plugins with an optional declarative agent, and comes with its own CLI. Microsoft says to start there and add Agents Toolkit or an SDK only when the scenario needs it. Custom engine apps stay on the separate app path with an SDK and Agents Toolkit."
  - q: "Which tool is better for agents that run without a user prompt?"
    a: "Declarative agents don't support proactive interactions. For agents that act on events, use Copilot Studio with event triggers or a custom engine agent built with code. In Copilot Studio, keep in mind that autonomous agent flow runs consume Copilot Credits even for Microsoft 365 Copilot licensed users."
---

Copilot Studio vs Agents Toolkit comes down to who builds and how much control you need. Copilot Studio is the low-code studio for makers who want connectors, environments and admin controls out of the box. Microsoft 365 Agents Toolkit, the evolution of Teams Toolkit, is the pro-code path in Visual Studio Code or Visual Studio for developers who manage manifests, code, models and hosting themselves.

Short answer: pick Copilot Studio when makers own the agent and connectors cover your systems; pick Agents Toolkit when developers own it and need source control, their own models or hosting. Both tools put an agent in front of Microsoft 365 Copilot users, which is why they get confused. The real choice is about operations: who owns the agent, where it runs, who pays for each answer and how admins govern it.

## What is the difference between Copilot Studio and Agents Toolkit?

Copilot Studio is a graphical, low-code studio for building and managing AI agents and workflows. Microsoft 365 Agents Toolkit is a suite of developer tools for building agents and apps that run across Microsoft 365 Copilot, Teams, Office, the web and other channels.

| Criterion | Copilot Studio | Microsoft 365 Agents Toolkit |
|---|---|---|
| Builder | Makers and power users | Professional developers |
| Where you work | Browser-based studio | Visual Studio Code extension (TypeScript, JavaScript), Visual Studio workload (.NET), CLI |
| Agent types | Agents with topics, tools, knowledge and agent flows; can publish to Microsoft 365 Copilot | [Declarative agents](https://www.m365.fm/entity/declarative-agent/) (JSON or TypeSpec) and [custom engine agents](https://www.m365.fm/entity/custom-engine-agent/) with the Agents SDK |
| Integrations | Prebuilt and custom Power Platform connectors | Your own APIs, actions and SDK code |
| Lifecycle | Power Platform environments | Code repository, CI/CD actions for GitHub and Azure DevOps |
| Billing | Copilot Credits, with inclusions for Microsoft 365 Copilot licensed users | Declarative agents run on Copilot; custom engines need your own hosting |
| Local testing | Test pane in the studio | Microsoft 365 Agents Playground, no developer tenant needed |

Microsoft's own tool guidance puts it in three rows. Use Agents Toolkit for "lower-level control of a supported declarative-agent project, manifests, or integrations". Use Agent Builder for a guided, managed declarative-agent experience. Use Copilot Studio for "managed workflows, Power Platform connectors, environments, and low-code agent logic".

## Is Teams Toolkit the same as Microsoft 365 Agents Toolkit?

Yes. Microsoft describes Microsoft 365 Agents Toolkit as "an evolution of Teams Toolkit". The scope grew from Teams apps to agents, Office add-ins and apps across Microsoft 365. You will still see teams-toolkit in some install links and older tutorials, but the current product name is Agents Toolkit.

## When should you choose Copilot Studio?

Choose Copilot Studio when a business team needs a working agent soon and the data sits in systems that Power Platform connectors already reach. You configure knowledge, tools and topics instead of writing an orchestrator.

Typical fits:

- An HR or IT help desk agent grounded in SharePoint policies
- An agent that writes to Dataverse or a ticketing system through a connector
- Agents that need separate development, test and production environments
- Agents that should also run on a website or another channel outside Microsoft 365

Copilot Studio can also host custom engine agents. Microsoft's comparison lists custom engine agents as "hosted in Microsoft 365 with Copilot Studio or externally with custom solutions such as Azure AI". So "custom orchestration" alone doesn't force you into code.

## When should you choose Microsoft 365 Agents Toolkit?

Choose Agents Toolkit when the agent is a software project: versioned in Git, reviewed in pull requests and deployed through a pipeline. It fits two scenarios.

**Declarative agents with full control.** You write the manifest, instructions, knowledge and API actions yourself. The agent still uses Copilot's orchestrator and model, needs no extra hosting and inherits Microsoft 365 compliance and responsible AI standards.

**Custom engine agents.** Microsoft recommends a custom engine when you need custom orchestration, your own or domain-specific models, group scenarios in Teams channels or meetings, availability outside Microsoft 365, or proactive messages without user input. The trade-off is explicit: you host the engine, usually on Azure, and you are responsible for compliance, security and responsible AI yourself.

A note for December 2026: for supported plugin scenarios, including plugins that contain a declarative agent, Microsoft now names Work IQ Dev Tools as the default professional-developer path and says to add Agents Toolkit or an SDK only when the scenario needs it. For custom engine agents and Teams apps, Agents Toolkit with the Agents SDK remains the documented route.

## How do costs differ between Copilot Studio and Agents Toolkit?

Copilot Studio charges in [Copilot Credits](https://www.m365.fm/entity/copilot-credits/). Agents Toolkit itself costs nothing extra, but what you build with it does: declarative agents depend on Copilot licensing and the capabilities they use, custom engine agents on your own hosting and model bills.

For Copilot Studio, Microsoft includes employee-facing use in the Microsoft 365 Copilot license when the user is licensed and the agent runs under that user's identity, within fair usage limits. Three exceptions matter:

1. Agent flow runs started autonomously, for example by an event trigger, consume credits at the standard rate even for licensed users.
2. Agents powered by the Microsoft Copilot harness don't get the no-charge inclusion.
3. When a tenant reaches 125% of its prepaid capacity without pay-as-you-go overage, agents in that environment are blocked, even mid-conversation. Users signed in with a Microsoft 365 Copilot license might not be blocked.

For custom engine agents, Microsoft's cost guidance says to "budget for your own orchestration, models, and hosting". External APIs and connector licenses add their own meters. Microsoft also warns not to assume "that a user license covers every component and external service".

My rule of thumb: Copilot Studio makes cost visible in one shared credit pool. Code moves cost into Azure and third-party bills, where it is easier to miss. Neither is cheaper by default; model the expected runs before you choose. For the controls, see [how to audit Copilot Studio billing and capacity](https://www.m365.fm/community/u/mirko-p/blog/audit-copilot-studio-billing-capacity-governance-controls/).

## How do you govern agents from either tool?

Governance differs more than the user experience does. Copilot Studio agents sit in Power Platform environments, so admins control them with environments, connector policies and agent inventory. Agents Toolkit projects are deployed as app packages, so they go through Microsoft 365 app management and your own code review.

Grounding rules apply to both. An agent only answers as well as its sources, and it respects the permissions of the data it reaches. Apply sensitivity labels and DLP in Microsoft Purview before you connect sensitive libraries, not afterward.

## Copilot Studio or Agents Toolkit: which should you pick?

My recommendation:

- Start with Agent Builder if a knowledge-only agent is enough. The [Agent Builder vs Copilot Studio comparison](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/) covers that step.
- Pick Copilot Studio when makers own the agent, connectors cover your systems and you want environments and credit reporting built in.
- Pick Agents Toolkit when developers own the agent, you need manifests in source control, your own models or channels outside Microsoft 365.
- Don't decide by skill set alone. Decide by who will run the agent in production a year from now.

For the wider picture including Microsoft Foundry, read [how to build AI agents in Microsoft 365: three ways compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

## Sources

- https://learn.microsoft.com/en-us/microsoft-365/developer/overview-m365-agents-toolkit
- https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/agents-overview
- https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-declarative-agent
- https://learn.microsoft.com/en-us/plugins/choose-plugin-development-tools
- https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/cost-considerations
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio
- https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management
