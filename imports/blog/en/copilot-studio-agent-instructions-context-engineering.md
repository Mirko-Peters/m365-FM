---
title: "Copilot Studio Agent Instructions: Fix Context Debt in 4 Layers"
summary: "Write Copilot Studio agent instructions short, in three blocks, then back them with Dataverse glossaries, narrow flow tools and data policies."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-studio, context-engineering, system-prompt, dataverse, agent-flows, dlp]
video: u_FBUK2Sd04
video_title: "Stop Copilot Hallucinations: Fix Your AI Context Debt"
video_date: 2026-10-24
keypoints:
  - "Context debt is the missing or sloppy context that forces an agent to guess: vague instructions, ungrounded data, undefined tools and absent policies."
  - "Copilot Studio agent instructions live on the agent's Overview page and can reference knowledge, tools, topics, agents and variables with the slash (/) menu."
  - "Microsoft advises keeping agent instructions as simple and short as possible and warns that they can't change search retrieval logic or the fallback message."
  - "A Dataverse knowledge source holds up to 15 tables and supports column synonyms and glossary terms, which map business words to real column names."
  - "An agent flow used as a tool must answer the agent within the 100-second action limit and needs the When an agent calls the flow trigger."
  - "Power Platform data policies sort connectors into Business, Non-Business and Blocked groups, and connectors in different groups can't share data."
faq:
  - q: "How long should Copilot Studio agent instructions be?"
    a: "Microsoft's guidance is to keep them as simple and as short as possible. Don't list the agent's tools or knowledge sources, because the agent already knows them. Spend the words on constraints, response format and hints for ambiguous cases instead."
  - q: "Can agent instructions change how citations look?"
    a: "No, and you shouldn't try. Microsoft says not to modify, override or interfere with the system-defined citation format or behavior. Because the system treats instructions similar to code, the wrong instructions can break citations and whether responses are shown at all."
  - q: "Why does my agent ignore an instruction to use a specific tool?"
    a: "An agent can't act on instructions for tools, knowledge or topics it doesn't have configured. Check that the tool is added, reference it with the slash menu using its exact name, and sharpen the tool's description, because the orchestrator chooses tools by name and description."
  - q: "How do I keep instructions identical across dev, test and production?"
    a: "Move the agent with solutions instead of retyping it. Put environment-specific values into environment variables and connection references, import custom connectors first, and publish the imported agent before you share it."
---

Copilot Studio agent instructions are the plain-text rules on the agent's **Overview** page that tell the agent how to behave. Keep them short, write them in three blocks for a conversational agent (constraints, response format, guidance) and reference tools or knowledge with the slash (`/`) menu. They reduce hallucinations only when the agent also has the context they point to: Dataverse knowledge with synonyms and a glossary, narrow agent flows and data policies. Missing any of these four layers creates context debt.

The video calls it context debt: the model isn't stupid, it was starved of schema, rules and boundaries. This guide turns the four-layer idea into concrete Copilot Studio settings, using only what Microsoft Learn documents.

## How do you write Copilot Studio agent instructions?

Open the agent, find **Instructions** on the **Overview** page and select **Edit**. Write plain text, and type a slash (`/`) to insert a reference to a knowledge source, tool, topic, agent, variable or Power Fx expression.

Microsoft's guidance for generative orchestration recommends three blocks for a conversational agent: **constraints**, **response format** and **guidance**. A loan support agent could look like this:

```
# Constraints
Only answer questions about loan applications in this business unit.
If a request needs data outside the configured knowledge, say you can't help and suggest contacting the lending team.

# Response format
Name the exact status value from the loan application table. Keep answers under five sentences.

# Guidance
Use /Update loan status only after the user confirms the loan ID and the target status.
```

### What to leave out of agent instructions

Microsoft lists several things that don't belong in the instructions:

- Don't list the available tools or knowledge sources. The agent already has that information.
- Don't reference tools or knowledge the agent doesn't have. It can't act on them.
- Don't add tone rules for default behavior, and don't rely on instructions for multilingual support.
- Don't touch the citation format. Microsoft says wrong instructions can break citations and whether responses are shown.

### What agent instructions can't change

Instructions have hard limits. They can't modify search retrieval logic, can't change how retrieved documents are shared and can't override the default fallback message; edit the **Fallback** topic for that. Microsoft says the system treats instructions similar to code. When answers break, remove the instructions and add them back one at a time.

My recommendation: version the instruction text in your solution notes (for example v1.3) and change one line per test run.

## What is context debt in a Copilot Studio agent?

Context debt is the gap between what the agent needs to know and what you gave it. The model fills that gap by guessing, which looks like an invented field name, a made-up status or a confident answer from general knowledge.

[Context engineering](https://www.m365.fm/entity/context-engineering/) pays that debt back layer by layer:

| Layer | What it answers | Copilot Studio feature | Typical symptom when missing |
|---|---|---|---|
| System | Who is the agent, what does it refuse? | Agent instructions | Chatty, off-topic or overconfident answers |
| Retrieval | Which facts and names are real? | Knowledge sources, Dataverse synonyms and glossary | Invented columns or status values |
| Tools | What may the agent change? | Agent flows and other tools with clear descriptions | Claims an action happened that never ran |
| Policies | Where may data go? | Power Platform data policies, authentication | Data drifting to connectors it shouldn't reach |

My rule of thumb: when an answer is wrong, first ask which layer was empty. Rewriting the instructions is often the wrong fix.

## How do you stop an agent from inventing Dataverse fields?

Give it the real names. When you add Dataverse as knowledge, you can select up to 15 tables per knowledge source, write a detailed description, and add **synonyms** per column and **glossary terms** for business vocabulary and acronyms.

That is where the video's "stage, step, phase" problem gets solved: add those words as synonyms of the status column, and the model no longer needs to invent a "loan stage" field. Microsoft notes that numeric or cryptic columns especially need a description, and that glossary updates can take up to 15 minutes to become available.

Two requirements catch people out. The environment needs Dataverse search turned on, and the agent must use **Authenticate with Microsoft**; no authentication and manual authentication aren't supported for Dataverse knowledge. If answers differ between users, the same permission pattern as in [SharePoint knowledge that works for the maker but not for users](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-sharepoint-knowledge-works-for-maker-not-users/) is a good first check.

## How do you give the agent safe actions instead of free text?

Expose each action as a narrow tool with a precise description. The orchestrator picks tools by name and description, so a description should say when to call the tool and when not to.

An agent flow becomes a tool when it uses the **When an agent calls the flow** trigger, ends with **Respond to the agent** with **Asynchronous response** turned off, is published and answers within the 100-second action limit. Add it under **Tools** > **Add a tool** > **Flow**, or inside a single topic if only that topic should use it.

My pattern: one flow per verb, typed inputs (loan ID, target status) instead of a free-text field, and a flow-side check that rejects invalid transitions. The agent can propose; the flow decides. When more than five tools are configured, Microsoft suggests naming the exact tool in the instructions. If the agent still calls the wrong one, work through the [generative orchestration debugging checklist](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-generative-orchestration-wrong-topic-trigger-debugging/).

## Which policies keep agent behavior consistent across environments?

Data policies set the outer fence. Admins classify connectors as **Business**, **Non-Business** or **Blocked**, and connectors in different groups can't share data. New connectors land in Non-Business by default.

Microsoft states that full enforcement of a policy change can take up to 24 hours, usually within an hour, and that apps, flows and chatbots that violate a policy are put into a suspended or quarantined state. A connector that works in a lax dev environment can therefore fail in production. Test with the production policy, not after it.

Consistency also depends on how you move the agent. Export it in a solution, put environment-specific values in environment variables and connection references, and import custom connectors before the agent solution. The [Copilot Studio ALM guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-alm-move-agents-between-environments-step-by-step/) covers the steps. For prompt-level attacks on top of this, read [preventing prompt injection and data leakage](https://www.m365.fm/community/u/mirko-p/blog/prevent-prompt-injection-data-leakage-copilot-studio-agents/).

## How do you prove the context fix worked?

Run the same prompt set before and after each change. Include normal questions, ambiguous ones ("move it to final"), invalid requests ("skip straight to approved") and data that must be refused.

Score three things: does the answer use real column and status names, does the agent only propose actions the flow allows, and are refusals specific. Run the set in test and production after import. If results differ, compare authentication, data policies and connection references before you touch the instructions.

## Sources

- https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-instructions
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-mode-guidance
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-dataverse
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-agent
- https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention
- https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-solutions-import-export
