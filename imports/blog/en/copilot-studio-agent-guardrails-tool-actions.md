---
title: "Copilot Studio Agent Guardrails: Stop Risky Tool Actions"
summary: "Copilot Studio agent guardrails stop risky actions before they run: tool confirmation, user credentials, input checks, data policies, threat checks, approvals."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-studio, ai-guardrails, human-in-the-loop, generative-orchestration, dlp, multistage-approvals]
video: n1T3WolaJP8
video_title: "Stop Smart AI Agents From Doing Dumb Things: The Trio Gate"
video_date: 2026-10-24
keypoints:
  - "A good guardrail check runs before a tool executes and asks three things: is the tool real, is the caller allowed, can the result be verified."
  - "The tool setting Ask the end user before running is No by default. Set it to Yes for every tool that sends, writes or deletes."
  - "Tools use End user authentication by default, so users only reach data they're allowed to see. Maker-provided runs with the maker's credentials."
  - "When a Copilot Studio agent violates a data policy, the Publish button becomes unavailable and makers and users see error messages."
  - "External threat detection (preview) can allow or block each tool call, but without a decision within one second the tool runs by default."
  - "Run a multistage approval (preview) in agent flows pauses a flow until human or AI approval stages are completed."
faq:
  - q: "Do these guardrails work for classic Copilot Studio agents?"
    a: "Partly. Data policies, authentication and approvals in agent flows apply either way. External threat detection is only called for agents that use generative orchestration and is skipped for classic agents. In classic mode tools run only when a topic calls them, which is itself a strong control."
  - q: "Can I limit which SharePoint sites or web endpoints an agent can reach?"
    a: "Yes, through a data policy in the Power Platform admin center. Under Configure connector > Connector endpoints you can allow or deny endpoints for SharePoint or public websites used as knowledge sources and for HTTP requests. The HTTP connector supports endpoint filtering."
  - q: "Does Microsoft Defender work as the external threat detection provider?"
    a: "Yes. Microsoft lists Microsoft Defender as one of three options, next to your own monitoring tool and other trusted security providers. You enter the provider's Microsoft Entra app ID and endpoint link per environment in the Power Platform admin center."
  - q: "What data does Copilot Studio send to an external threat detection provider?"
    a: "The recent user prompt and chat history, outputs of earlier tools, conversation metadata such as agent, user, tenant and trigger, and the planned tool call with its reasoning and proposed inputs. Microsoft warns that the provider's data handling may differ, including storage outside your region, so check compliance first."
  - q: "Should an AI stage approve actions on its own?"
    a: "Microsoft's guidance is no for sensitive cases. For financial transactions, legal decisions, personnel actions and compliance-critical processes, make sure a human approval stage is reached. An AI stage can pre-screen routine requests and route approved ones to a later human stage."
---

Copilot Studio agent guardrails are the checks that run before an agent's tool touches real data. To stop risky actions, require user confirmation on tools that write or send, run tools with the user's credentials, validate inputs, block unwanted connectors with a data policy, add runtime threat detection, and route high-stakes steps through an approval stage.

Better instructions don't solve this. The model proposes a plan based on probabilities, but an action needs a clear yes or no. The reliable pattern is a gate between "the agent wants to" and "the agent does".

## What should a guardrail check before an agent runs a tool?

It should check three things, in order: the tool exists with valid arguments, the caller has permission right now, and the outcome can be verified afterward. If one check fails, nothing runs.

The video calls this a "trio gate", and it maps cleanly to Copilot Studio settings:

| Check | Question it answers | Copilot Studio control |
|---|---|---|
| Capability | Is this a registered tool with valid inputs? | Tool description, input **Customize** with **Input validation**, **Custom value** inputs |
| Permission | Is this user allowed to do this here? | **End user** authentication, data policies, connector endpoint filtering |
| Verifiable outcome | Can we prove what happened and stop it if needed? | **Ask the end user before running**, external threat detection, multistage approvals, Purview audit logs |

My rule of thumb: if a check lives only in the agent's instructions, it's a suggestion. A guardrail is a setting the model can't talk its way past.

## How do you make a Copilot Studio agent ask before running a tool?

Open the tool's **Details** and set **Ask the end user before running** to **Yes**. The default is **No**, so every tool you add runs without confirmation until you change it.

With generative orchestration on, **Allow agent to decide dynamically when to use the tool** is selected by default, and the orchestrator picks the tool based on its **Description**. A vague description leads to wrong tool choices. Two further options narrow what the model can do:

- Clear the dynamic option, and the tool runs only when a topic calls it.
- Set an input's **Fill using** to **Custom value** (a fixed value, variable or Power Fx formula) instead of **Dynamically fill with AI**, so the model can't invent a site URL or recipient.

Under **Customize** you can set **Input validation** and **Retry logic** for each input. Microsoft allows up to 128 tools per agent with generative orchestration but recommends 25 to 30 for best results. Fewer tools also mean fewer wrong picks.

My recommendation: confirmation **Yes** for anything that sends email, posts to Teams, updates a record or deletes. Read-only lookups can stay at **No**.

## Which credentials should Copilot Studio tools use?

Use **End user** authentication, the default, so the tool runs with the user's own permissions and users only get data they're allowed to see. **Maker-provided** runs every call with the maker's credentials.

Maker credentials are the classic way an agent becomes a privilege escalation path: a user without access to a finance list can still change it through the agent. Microsoft lists **Run tools with user credentials** as a security control for exactly this reason. Event triggers can only use the maker's credentials, and users of a published agent might reach data and actions through them, so scope that account tightly, as described in [building autonomous agents with triggers](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/).

## How do data policies work as Copilot Studio agent guardrails?

A data policy in the Power Platform admin center blocks connectors, channels, HTTP requests and triggers for agents in an environment. Enforcement happens in real time: makers and users see error messages for any violation, and the **Publish** button becomes unavailable.

Configure it under **Security** > **Data and privacy** > **Data policy**. Connectors to block for common goals:

- **Chat without Microsoft Entra ID authentication in Copilot Studio** stops agents that don't require sign-in.
- **HTTP** stops raw HTTP calls, or use endpoint filtering to allow only approved domains.
- **Microsoft Copilot Studio** stops event triggers.
- Blocking prebuilt or custom connectors also blocks those tools in connected MCP servers.

Under **Configure connector** > **Connector endpoints** you can allow or deny SharePoint sites and public websites used as knowledge sources. That gives you the "allow list" from the video as an enforced setting, not a design document. For the wider Microsoft 365 Copilot side, see [Copilot governance and guardrails](https://www.m365.fm/community/u/mirko-p/blog/copilot-governance-guardrails-permissions-policies/).

## Can Copilot Studio block a tool call at runtime?

Yes, with external threat detection (preview). Before each tool call, the orchestrator sends the planned call, its reasoning, proposed inputs and the recent conversation to a threat detection endpoint, which returns allow or block. On block, the agent stops and tells the user the message was blocked.

Set it up per environment in the Power Platform admin center under **Security** > **Threat detection** > **Additional threat detection**. You need a Microsoft Entra app registration and the **Power Platform Administrator** role. Microsoft Defender is one of the supported providers.

Two details matter. External threat detection only runs for agents with generative orchestration. And if no decision arrives within one second, the tool runs by default. Under **Set error behavior** you can switch from **Allow the agent to respond** to **Block the query**.

My recommendation: choose **Block the query** for agents that write to business systems. A guardrail that opens when it times out is a weak one. For prompt injection at the model layer in Foundry, see [Foundry guardrails and Prompt Shields](https://www.m365.fm/community/u/mirko-p/blog/foundry-guardrails-prompt-shields-block-prompt-injection/).

## How do you add human-in-the-loop approval to an agent action?

Put the action in an agent flow and add **Run a multistage approval** from the **Human review** section. The flow starts the approval, waits until it's completed, and only then continues. Approvers respond in the Teams Approvals app, Outlook or the Power Automate portal.

A manual stage uses **First to respond** or **Everyone must approve**. An AI stage reads your instructions and returns **Approve** or **Reject** with a rationale. AI stages need [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) in the environment, otherwise the approval stalls.

The feature is in preview, with limits: no ALM support, no sharing, file attachments aren't supported, and the same approver can't sit in several stages. Microsoft's guidance: for financial, legal, personnel and compliance decisions, make sure a human stage is reached.

## Which guardrail should you set up first?

Start with what changes data. Set **Ask the end user before running** on write tools and switch tools to **End user** authentication, which takes minutes per agent. Then apply a data policy per environment, then threat detection and approvals for agents that act autonomously.

Verification is the part most people skip. Maker activity is logged in Microsoft Purview, and Microsoft Sentinel can alert on agent activity. If you can't answer "who triggered which tool with which input", the guardrails aren't finished yet.

## Sources

- https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/external-security-provider
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-triggers-about
