---
title: "Generative vs Classic Orchestration in Copilot Studio"
summary: "Generative vs classic orchestration: generative lets the AI pick topics, tools and knowledge, classic follows trigger phrases. How to choose and switch."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [generative-orchestration, copilot-studio, copilot-studio-topics, ai-agent, power-automate]
video: VLIxXSdZpqU
video_title: "Copilot Studio vs Power Automate: Agents vs Workflows"
video_date: 2026-12-29
keypoints:
  - "Generative orchestration uses a language model to plan which topics, tools, agents and knowledge sources answer a request."
  - "Classic orchestration matches the user's message to trigger phrases and then follows the topic you built."
  - "New agents on the standard harness use generative orchestration by default, unless an admin has turned it off in the environment."
  - "Event triggers, which let an agent start without a user message, need generative orchestration."
  - "The setting exists only for standard harness agents. Orchestration in the Microsoft Copilot harness can't be configured."
  - "On the standard harness, a classic answer costs 1 Copilot Credit, a generative answer 2 and an agent action 5."
  - "Payments, deletions and other irreversible steps belong in fixed logic with a confirmation, not in the AI plan."
faq:
  - q: "Can I switch an existing agent from classic to generative orchestration?"
    a: "Yes. In a standard harness agent, open Settings, go to Generative AI and select Yes under Orchestration. Copilot Studio then generates a default description for each existing topic from its trigger phrases. Review those descriptions, because the agent no longer selects topics by trigger phrase. Test before you publish."
  - q: "Can generative orchestration be turned off for a whole environment?"
    a: "Yes. Microsoft Learn says that if an admin turns off the ability to use generative orchestration in an environment, agents created there can only use classic orchestration."
  - q: "Do topics still work with generative orchestration?"
    a: "Yes. A topic becomes one of the building blocks the agent can choose, based on the description of its purpose. Inside the topic, your nodes still run in the order you built them, so topics remain the place for exact wording and fixed steps."
  - q: "Can I force the agent to use one specific knowledge article?"
    a: "No. Microsoft's guidance says you currently can't do this on demand, because the AI chooses articles based on the query. If an answer must be word for word, write it into a topic."
  - q: "Is classic orchestration being retired?"
    a: "I found no retirement date on the Microsoft pages listed below. Microsoft says standard harness agents remain fully supported next to the newer Microsoft Copilot harness, and classic orchestration is still a documented setting."
---

The choice between generative and classic orchestration decides who picks the next step in a Copilot Studio agent. With generative orchestration, a language model chooses the topics, tools and knowledge for each request. With classic orchestration, the agent matches trigger phrases and follows the topic you built. Choose generative for varied requests, classic for fixed and repeatable conversations.

## What is the difference between generative and classic orchestration?

Generative orchestration plans, classic orchestration matches. Microsoft documents these differences:

| Behavior | Generative | Classic |
|---|---|---|
| Choosing a topic | By the description of its purpose | By matching trigger phrases |
| Using tools | The agent can call them by name and description | Only when a topic calls them |
| Using knowledge | Can search proactively | Fallback, or called from a topic |
| Several requests in one message | Can combine topics, tools and knowledge | Tries to select a single topic |
| Missing information | Agent can write the question itself | You add question nodes |
| Final answer | Generated from everything it used | You write message nodes |
| Child and connected agents | Yes, chosen by description | Not applicable |

An example: "My laptop is broken, and how many vacation days do I have left?" A generative agent can open a ticket with one tool and look up the balance with another. A classic agent tries to pick one topic, so the second question can go unanswered.

## When should you use generative or classic orchestration?

Use generative orchestration when people phrase requests in many ways or need several systems in one conversation. Use classic when every path is known and must stay the same.

| Your situation | My recommendation |
|---|---|
| Employee help desk with many topics and tools | Generative |
| Agent that starts when a record changes | Generative, because event triggers require it |
| Agent that hands work to other agents | Generative, because classic doesn't support it |
| Short menu with five fixed answers | Classic |
| Wording approved by legal | A topic with fixed messages, in either mode |
| Payment, deletion or access change | Fixed logic with confirmation, in either mode |

My rule of thumb: start with generative, and move single steps into fixed topics or flows when a wrong choice would cost money or trust.

## How does generative orchestration work in Copilot Studio?

The agent turns the message into a plan, runs the steps and writes one answer. In simple terms:

1. **Read the request.** This is a user message or, for autonomous agents, an event.
2. **Pick the building blocks.** The agent compares names and descriptions with the request. Microsoft's guidance says names carry more weight.
3. **Fill the inputs.** If a tool needs an order number, the agent asks for it.
4. **Run and answer.** The agent combines the results into one response.

Good names and descriptions therefore lead to better plans. Name a tool "Create expense claim", not "Flow1", and describe in one sentence when to use it. If two descriptions overlap, the agent may call the wrong one or both. For that problem, use my [checklist for wrong topic selection](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-generative-orchestration-wrong-topic-trigger-debugging/).

## How do you turn generative orchestration on or off?

Open the agent's **Settings**, go to the **Generative AI** section and find **Orchestration**. For **Use generative AI orchestration for your agent's responses?**, select **Yes** for generative or **No** for classic.

Three points to check before you switch:

- **New agents already use it.** Generative orchestration is the default, but a prebuilt agent comes with its own setting.
- **Trigger phrases lose their role.** Copilot Studio generates topic descriptions from them when you switch to generative. Review each one.
- **Your agent might not have the setting.** Copilot Studio now offers several harnesses, the runtimes that power an agent. The classic or generative choice belongs to the **standard harness**. In the **Microsoft Copilot harness**, all agents use one orchestration model that you can't configure, and topics are replaced by hooks.

To create a standard harness agent, select **Explore what else is possible with agents** on the home page. Agents can't be moved from the Microsoft Copilot harness back to the standard harness, so decide this first.

## Does generative orchestration cost more than classic?

Usually yes, because generative answers and agent actions have higher rates than fixed answers. These are the Copilot Credit rates for standard harness agents:

| Event | Copilot Credits |
|---|---|
| Classic answer, written by you in a topic | 1 |
| Generative answer | 2 |
| Agent action | 5 |

With generative orchestration, actions and topics both count as agent actions. In Microsoft's example, four action calls cost 20 credits. For internal agents, usage by people with a Microsoft 365 Copilot license is largely included, with conditions listed on the billing page. "Usually yes" is my reading of the rates, so check a typical conversation against them first.

## What are the limits of generative orchestration?

You give up some control over wording, order and source selection. Classic has limits too: it tries to select a single topic, and tools run only when a topic calls them. For generative mode, Microsoft lists these:

- **No disambiguation topic.** The **Multiple Topics Matched** system topic isn't called.
- **Changes to Conversational boosting are ignored.** The agent doesn't use this system topic when it searches knowledge.
- **No custom entities as inputs.** Closed lists and regex entities need a **Question** node in a topic.
- **Limited conversation history.** The agent can miss something from earlier in the chat.
- **Links become plain text.** This affects hyperlinks found in knowledge sources such as Word or PDF files.

## Which actions should you not leave to generative orchestration?

Sort every action by risk before you give it to the agent. Microsoft describes three layers:

1. **AI harness layer:** questions, lookups and simple requests. The agent plans freely within its guardrails.
2. **Hybrid layer:** medium risk. A person or a rule steps in, for example a manager approval above a set amount.
3. **Deterministic layer:** irreversible actions. Keep them away from the planner, or wrap them in a topic that asks the user to confirm.

An instruction such as "always ask before deleting" is text for a language model. A confirmation node is a step that runs. Use the node for anything you can't undo.

Before you publish, watch the **activity map** while you test. It shows the plan that the agent generated and is available only with generative orchestration. Change one description at a time, then repeat the same test questions.

## Is generative orchestration the same as a Power Automate workflow?

No. A Power Automate flow runs the steps you designed, in the order you designed them. Generative orchestration decides at run time which steps are needed.

The two work well together. The agent interprets the request, then calls a flow that performs the fixed part, such as writing the record and notifying finance. The same input should produce the same result in the flow, even if the conversation before it was different. For the full comparison, see [Copilot Studio agent vs Power Automate](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-vs-power-automate-when-to-use-which/).

## Sources

- [Orchestrate agent behavior with generative AI (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions)
- [Apply generative orchestration capabilities (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/guidance/generative-orchestration)
- [Event triggers overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-triggers-about)
- [Review agent activity (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-review-activity)
- [Copilot Credits billing rates (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
- [Harnesses in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)
- [Agents powered by the Microsoft Copilot harness (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/overview)
- [Access standard agents and agent flows (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/switch-experiences)
- [Natural language understanding options (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/nlu-overview)
