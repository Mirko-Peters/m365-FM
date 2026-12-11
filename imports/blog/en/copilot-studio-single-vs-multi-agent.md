---
title: "Copilot Studio Single vs Multi-Agent: When to Split an Agent"
summary: "Copilot Studio single vs multi-agent: start with one agent and split only for a clear reason, such as 30 to 40 routing choices, separate owners or access rules."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [copilot-studio, connected-agents, multi-agent-architecture, generative-orchestration, copilot-credits]
video: 112_54_kDPo
video_title: "Microsoft Copilot Studio: Single vs Multi-Agent Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft's guidance for Copilot Studio is to start with one agent and split only when you clearly see a need for modularity or a boundary one agent shouldn't cross."
  - "Routing can degrade when a main agent has more than 30 to 40 choices of action, counting tools, topics and other agents, or fewer choices with similar descriptions."
  - "Child agents are lightweight agents inside your agent and always receive the parent's context. Connected agents are separate agents with their own orchestration, tools and knowledge."
  - "Connected agents add latency through extra orchestration hops and widen the testing, management and governance surface of a solution."
  - "Subagents are researchers, not responders: Microsoft recommends exactly one final response per user question, delivered by the parent agent."
  - "Copilot Studio bills Copilot Credits per feature used, so one turn can consume several rates, for example 10 credits for tenant graph grounding plus 2 for a generative answer."
faq:
  - q: "Can a connected agent itself have connected agents in Copilot Studio?"
    a: "Not if it should also serve another main agent. Microsoft Learn states that an agent used as a main agent with connected agents can't also be used as a connected agent for a second main agent. Agents without connected agents can be reused across several main agents, and they can still have their own child agents."
  - q: "Which external agents can a Copilot Studio agent connect to?"
    a: "Besides other Copilot Studio agents in the same environment, Microsoft Learn lists agents available over the A2A protocol, Microsoft Foundry agents, Fabric data agents and agents built with the Microsoft 365 Agents SDK. The Foundry, Fabric and Agents SDK connections are in public preview."
  - q: "Do multi-agent setups cost extra for Microsoft 365 Copilot users?"
    a: "Employee-facing use of standard-harness Copilot Studio agents is included in the Microsoft 365 Copilot license when the user is licensed and the agent runs with that user's identity, within fair usage limits. Autonomous agent flow runs are charged at the standard rate, and the inclusion doesn't apply to agents powered by the Microsoft Copilot harness."
  - q: "What happens when a tenant runs out of Copilot Credits?"
    a: "Enforcement starts when a tenant reaches 125% of its prepaid capacity. Agents in that environment are blocked and users see a message that the agent has reached its usage limit. Environments that bill overage to a pay-as-you-go plan aren't blocked by running out of prepaid credits."
  - q: "Do citations survive when a subagent hands its answer back?"
    a: "Not always. Microsoft Learn lists as a known limitation that citations might not be maintained when outputs pass from an agent back to the calling agent. If source links matter, for example in an HR policy agent, test this path before you split the knowledge into subagents."
---

In Copilot Studio, a single agent is the right default. Multi-agent is the exception you choose for a named reason. Microsoft's guidance is to start with one agent and split only for a clear need. Typical triggers: routing starts to degrade, which can happen past 30 to 40 choices of action, or one part needs its own tools, owner, access rules or reuse by other agents.

| | Single agent | Multi-agent (child or connected agents) |
|---|---|---|
| When it fits | One team, one domain, routing stays reliable | Different domains, governance or access rules, or reuse by several main agents |
| Routing limit | Can degrade past 30 to 40 choices of action | Each agent keeps a smaller, distinct set of choices |
| Responses | The agent answers the user | Subagents return findings; the parent gives one final response |
| Overhead | Lowest: one agent to build, test and govern | Extra orchestration hops, more testing and governance |
| Cost | Credits per feature used | Every extra handoff can add credit-consuming features |

## What does multi-agent mean in Copilot Studio?

Multi-agent in Copilot Studio means one main agent calls other agents to handle part of a request. There is no separate product: the main agent orchestrates, the others act as specialists.

Two building blocks exist. A **child agent** is a lightweight agent inside your existing agent. It always receives the parent's context. A **connected agent** is a separate agent with its own orchestration, tools and knowledge, and it keeps separate transcripts. The [generative orchestration](https://www.m365.fm/entity/generative-orchestration/) layer of the main agent decides which of them to call, based on their names and descriptions.

## When is one Copilot Studio agent enough?

One agent is enough as long as it reliably picks the right action and one team owns the whole solution. Most internal helpers stay in that zone.

Microsoft Learn gives a rule of thumb for the limit: routing quality can drop when a main agent has more than 30 to 40 choices of action, counting tools, topics and other agents. It can also drop earlier if several tools have similar descriptions.

My own test: if you can't say in one sentence why a piece deserves to be its own agent, it doesn't.

## When should you split into multiple agents in Copilot Studio?

Split when a subtask meets at least one of the three conditions Microsoft names: it needs its own tools or knowledge from a different domain, it needs different governance or access controls than the main agent, or several main agents will reuse it.

Microsoft is direct about the opposite case: "Don't create a separate agent for every subtask." If none of the three conditions applies, a child agent or plain topic does the job with less overhead. And if you only have one knowledge source, Microsoft recommends a single agent instead of two subagents searching the same content.

## Child agents vs connected agents: which one fits?

Child agents fit a single use case owned by one team. Connected agents fit when separate teams, settings, channels or release cycles are involved.

| Question | Child agent | Connected agent |
|---|---|---|
| Who owns it? | One developer or a small team owns the whole solution | Different teams manage agents independently |
| Own settings, model or authentication? | No, shares the main agent's configuration | Yes, its own settings, for example which model it uses |
| Published separately? | No | Yes, can run on its own channels and be used by other agents |
| Separate ALM? | No | Yes, its own lifecycle |
| Conversation context | Always receives the parent's context | Controlled by a context setting; don't assume history arrives |
| Typical job | Create a ticket, check a status, book a flight | Reusable domain service, such as pricing for several front-door agents |
| Cost of the choice | Little extra overhead | Extra orchestration hops, more to test, manage and govern |

You can mix both. A common shape is a connected agent for a reusable domain that uses its own child agents for narrow jobs inside it. One structural limit to plan for: an agent that already acts as a main agent with connected agents can't also be a connected agent for a second main agent. The [connected agents](https://www.m365.fm/entity/connected-agents/) entry collects more background.

My recommendation: default to child agents and promote one to a connected agent only when a second team or a second main agent actually needs it.

## How should subagents be instructed in Copilot Studio?

Subagents should return findings to the parent and never answer the user themselves. Microsoft's guidance puts it as "Subagents are researchers, not responders."

The parent's instructions should spell out the pattern: invoke the subagent, wait, combine the results and respond, with exactly one final response per user question. Each subagent needs to be told it is a subagent. Without that, it behaves like a standalone agent and messages the user directly, so the person gets two or three partial answers. Microsoft recommends firm wording such as MUST, DO NOT and NEVER, because soft phrasing like "please try to" loses priority when instructions conflict.

Descriptions matter just as much. The parent routes by name and description, so each must be accurate, distinct and specific. "Searches HR policy documents" routes well; "This agent can help with questions" doesn't.

## How does a multi-agent setup affect Copilot Studio costs?

Copilot Studio bills Copilot Credits for each feature an interaction uses, not per conversation. Every extra handoff can add generative answers, actions or grounding to the bill.

On the standard harness, a classic answer costs 1 credit, a generative answer 2, an agent action 5 and tenant graph grounding 10. Microsoft's own example: one complex prompt can use 12 credits, 10 for grounding and 2 for the generative answer. A [capacity pack](https://www.m365.fm/entity/copilot-credits/) holds 25,000 Copilot Credits, unused credits don't carry over to the next month, and pay-as-you-go bills actual usage through an Azure subscription.

Two details soften this for internal agents. Employee-facing use by a user with a Microsoft 365 Copilot license, running under that user's identity, is not charged within fair usage limits. For prepaid capacity, enforcement starts at 125%: agents are blocked and users see a message that the agent has reached its usage limit. Admins can set monthly limits per agent, and Microsoft provides an agent usage estimator for forecasts.

For the bigger picture of build options, see [How to Build AI Agents in Microsoft 365: 3 Ways Compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/). The engine question is covered in [AI Agent Harness: What It Is](https://www.m365.fm/community/u/mirko-p/blog/ai-agent-harness-what-it-is-microsoft/).

## How do you test a multi-agent setup in Copilot Studio?

Test the paths that should fail, not only the ones that should work. Microsoft recommends questions outside every subagent's domain, such as asking about the weather when the agents cover HR and IT.

Check that the parent handles "both agents found nothing" gracefully instead of inventing an answer, that only one final response reaches the user, and that a connected agent doesn't ask the user to repeat something.

My recommendation: write the test questions before you split. If you can't write a question that only the new agent should answer, the boundary isn't real yet.

## Sources

- [Multi-agent patterns in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/multi-agent-patterns)
- [Add other agents: child agents and connected agents (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-add-other-agents)
- [Billing rates and management (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [Licensing for agents powered by the standard harness (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing)
- [Microsoft Copilot Studio licensing guidance (Microsoft)](https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio)
