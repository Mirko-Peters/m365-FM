---
title: "Autonomous Agents Governance in Microsoft 365: 6 Checks"
summary: "Autonomous agents governance in Microsoft 365: scope credentials, govern triggers, add human approvals, log activity, inventory agents and control memory."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [autonomous-agent, copilot-studio, agent-365, agent-id, microsoft-purview-audit, foundry-agent-service]
video: ImCDkKgHO2c
video_title: "Autonomous Agents In Microsoft 365   Productivity Hack or Admin Nightmare Governance, Memory & Azure"
video_date: 2026-10-29
keypoints:
  - "An autonomous agent in Copilot Studio acts on a configured event without waiting for a user prompt, using the instructions, tools and safeguards you define."
  - "Copilot Studio event triggers can only use the agent maker's credentials, so users can reach data and actions through the agent with the maker's access."
  - "Admins can block event triggers for Copilot Studio agents with data policies in the Power Platform admin center."
  - "Microsoft advises enforcing hard limits on agent actions instead of relying on instructions such as 'only send an email after checking a source'."
  - "Multistage approvals in Copilot Studio agent flows (preview) combine human and AI approval stages before a flow continues."
  - "In the Foundry Agent Service standard setup, conversation history and agent metadata are stored in your own Azure Cosmos DB account."
faq:
  - q: "Is a Copilot that drafts a reply already an autonomous agent?"
    a: "No. A Copilot that suggests text leaves the final action to the user. An autonomous agent starts on an event and runs actions itself. The governance load starts when an agent can write, send or change data without a person clicking send."
  - q: "Do I need Microsoft Agent 365 to govern Copilot Studio agents?"
    a: "Not for the basics. Data policies, environment routing, maker audit logs in Microsoft Purview and publishing controls are part of Copilot Studio and the Power Platform admin center. Microsoft describes Agent 365 as the central control plane across agents and says extending Microsoft Entra security features to agents requires it."
  - q: "Can an autonomous agent run with each user's own permissions?"
    a: "Event triggers can't. Microsoft states they use only the maker's credentials. Tools that a user calls in a conversation can be configured to run with the user's credentials, which is the safer default for chat scenarios."
  - q: "Where does a Foundry agent keep its conversation memory?"
    a: "In the standard agent setup, Foundry Agent Service stores messages, conversation history and agent metadata in an Azure Cosmos DB account you bring, files in your Azure Storage and vector stores in Azure AI Search. Standard setup enforces project-level data isolation by default."
  - q: "Which autonomous agent should I pilot first?"
    a: "My recommendation: a read-heavy, internal task with a small blast radius, such as triaging requests or preparing a summary for a person to send. Leave customer-facing replies and writes to finance or HR records until the logging and approval steps have been tested."
---

Autonomous agents governance in Microsoft 365 means deciding, before an agent acts on its own, whose credentials it uses, which events can start it, which actions need a human approval, where its activity is logged, how it is inventoried with an owner and where its memory lives. Get these six checks right, and an autonomous agent becomes a controlled workflow instead of an unsupervised account.

A Copilot suggests and you click. An [autonomous agent](https://www.m365.fm/entity/autonomous-agent/) starts on an event, plans, calls tools and reports afterwards. Microsoft's guidance puts it plainly: autonomous agents in Copilot Studio "can act without waiting for a user prompt."

## What changes when an agent acts instead of suggests?

The risk moves from bad text to bad actions. A wrong draft costs a minute to fix. A wrong action sends the email, books the meeting or updates the record before anyone looks.

| | Copilot (assist) | Autonomous agent (act) |
|---|---|---|
| Starts on | A user prompt | A configured event or schedule |
| Who executes | The user clicks send or save | The agent calls tools and actions |
| Credentials | The signed-in user | For event triggers in Copilot Studio: the maker |
| Memory | The current conversation | Can persist across runs, for example in Azure Cosmos DB with Foundry Agent Service |
| Main governance question | What data can it see? | What can it do, and who checks it? |

An agent doesn't reason like an employee. It follows instructions, tools and permissions. If it holds calendar rights, it can book meetings. That is why Microsoft warns not to rely on instructions like "only send an email after checking a knowledge source" to prevent unauthorized actions. Enforce the limit in permissions and flow design instead.

## Which credentials does an autonomous agent use?

In Copilot Studio, event triggers use only the agent maker's credentials. Microsoft states that if you publish an agent with authenticated event triggers, users might access information or trigger actions with the author's credentials, and Copilot Studio reminds you before publishing.

That makes the maker account the real boundary. Practical rules:

- Build autonomous agents with a dedicated account that has only the access the task needs, not with an admin's personal account.
- Apply least privilege literally. Microsoft's example: if the agent only needs to read a database, don't give it write access.
- For conversational tools, use **Run tools with user credentials** so the agent acts with the caller's permissions.
- Give agents their own identity where the platform supports it. [Microsoft Entra Agent ID](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/) provides specialized identity constructs built for AI agents. Copilot Studio agents don't get one automatically: Microsoft states that for organizations that onboard Agent 365, Copilot Studio agents can be represented as identities in Microsoft Entra, and that extending Entra security features to agents requires Microsoft Agent 365.

## How do you control which agents can run autonomously?

Admins control triggers with data policies in the Power Platform admin center. Which triggers makers can use depends on those policies, and admins can block event triggers for agents entirely in an environment.

Combine this with two other Copilot Studio controls: **environment routing**, which gives makers a separate, safe space to build, and the ability to turn off publishing of agents that use generative AI features. My rule of thumb: allow event triggers only in a governed environment with a named owner, and keep personal default environments trigger-free.

Also check trigger authenticity. Microsoft recommends verification checks, such as sender validation for an email-triggered agent, so an attacker can't spoof a trigger. Trigger payloads can carry sensitive data that the agent may pass on through actions. Prompt injection belongs in the same review; see [how to prevent prompt injection and data leakage in Copilot Studio agents](https://www.m365.fm/community/u/mirko-p/blog/prevent-prompt-injection-data-leakage-copilot-studio-agents/).

## When should an autonomous agent require human approval?

Require approval whenever the agent writes to core records, spends money, sends external messages or touches HR, finance or legal data. Microsoft's guidance: for high-stakes tasks, keep a human in the loop and have the agent request approval before sensitive actions.

Copilot Studio agent flows offer **Run a multistage approval** in the Human review section. It combines manual stages with AI stages and waits until the requests are completed before the flow continues. Approvers respond in the Microsoft Teams Approvals app, Outlook or the Power Automate portal. The feature is in preview, AI stages need Copilot Credits in the environment, and Microsoft advises human stages for financial, legal, personnel and compliance decisions.

My recommendation: low-risk reads such as summaries or document lookups can run without approval. Every write operation gets an approval stage by default until the agent has a clean track record.

## How do you audit what an autonomous agent did?

You need a record of triggers received, decisions made and actions taken. Microsoft lists exactly those items in its autonomous agent guidance and recommends feeding agent activity into security monitoring.

Copilot Studio gives admins maker audit logs in Microsoft Purview and alerting on agent activities through Microsoft Sentinel. Runtime telemetry such as agent invocation events, tool and action calls and policy enforcement decisions is processed by the Microsoft Purview audit logging pipeline. Microsoft Purview can also help discover, protect and govern the interactions (prompts and responses) with agents published to Microsoft 365. For searching and exporting those records, see [Microsoft Purview Audit search, export and retention](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/). Note that the video calls it "Azure Purview": the current name is Microsoft Purview.

Inventory is the other half. Microsoft's Cloud Adoption Framework says every agent should be discoverable through an approved inventory process, with an accountable owner and a risk classification. Microsoft describes Agent 365 as the control plane for AI agents, regardless of where they are built or acquired.

## Where does agent memory live, and who controls it?

Memory is what turns a chat into a persistent worker. In the Foundry Agent Service standard setup, Azure Cosmos DB stores messages, conversation history and agent metadata, Azure Storage holds uploaded files, and Azure AI Search holds vector stores. All of it sits in Azure resources you own, with project-level isolation by default.

For governance this is good news: memory is data in your tenant, so the same rules apply as for any data store. Decide who can read the Azure Cosmos DB account, how long conversation data is kept and which classifications an agent may read. The Cloud Adoption Framework asks data governance teams to define exactly that.

## Autonomous agents governance checklist: 6 checks before go-live

Microsoft recommends testing in a sandbox, rolling out in stages and expanding responsibility in small steps. My preflight checklist before switching on autonomy:

| # | Check | Control in Microsoft 365 and Azure | Done when |
|---|---|---|---|
| 1 | Credentials | Dedicated maker account, least-privilege connections, user credentials for conversational tools | The maker account can do only what the task needs |
| 2 | Triggers | Data policies in the Power Platform admin center, environment routing | Event triggers run only in a governed environment |
| 3 | Human approval | Run a multistage approval in agent flows (preview) | Every write, send or payment has an approval stage |
| 4 | Logging | Maker audit logs in Microsoft Purview, alerts in Microsoft Sentinel | Logs and alerts are tested with a real run |
| 5 | Inventory | Approved inventory process, Agent 365 as control plane | The agent has an owner and a risk class |
| 6 | Memory | Azure Cosmos DB, Azure Storage and Azure AI Search in your Foundry standard setup | Access and retention for the memory store are defined |

Start with predictable internal tasks and keep customer-facing agents for later. For the build itself, follow [Copilot Studio autonomous agents with event triggers](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/).

## Sources

- https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/autonomous-agents
- https://learn.microsoft.com/microsoft-copilot-studio/authoring-triggers-about
- https://learn.microsoft.com/microsoft-copilot-studio/security-and-governance
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals
- https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id
- https://learn.microsoft.com/azure/foundry/agents/concepts/standard-agent-setup
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/governance-security-across-organization
- https://learn.microsoft.com/en-us/microsoft-365/copilot/agent-essentials/agent-essentials-overview
