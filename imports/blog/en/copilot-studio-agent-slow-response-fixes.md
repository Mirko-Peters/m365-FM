---
title: "Copilot Studio Agent Slow? Causes and Fixes for Latency"
summary: "Copilot Studio agent slow to answer? The usual causes are slow flows, oversized tool output, long context and external lookups. How to find and fix each one."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [copilot-studio, agent-flows, power-automate, generative-orchestration, dataverse, context-engineering]
video: go3_7LRE8LM
video_title: "Copilot Context Engineering   Stop Building Dumb Copilots in Power Platform"
video_date: 2026-10-21
keypoints:
  - "Microsoft says cloud flows invoked from Copilot Studio agents can introduce latency and that generative orchestration can add latency compared to classic NLU."
  - "A flow called by a Copilot Studio agent must respond within the 100-second action limit, otherwise the agent reports a FlowActionTimedOut error."
  - "Actions placed after the Respond to the agent step keep running for up to the 30-day flow run duration limit without delaying the answer."
  - "Express mode for agent flows is a preview feature that speeds up execution but limits a run to 100 actions and connector responses to 64 KB."
  - "Instead of cloud flows, Microsoft suggests direct connector calls or the Send HTTP request node to reduce latency."
  - "Flows used by an agent must respond synchronously. With Asynchronous response turned on, the agent can fail with error code 3000."
faq:
  - q: "Does generative orchestration make a Copilot Studio agent slower than classic topics?"
    a: "It can. Microsoft describes a tradeoff: classic NLU works well for specific intents but struggles with complex queries, while generative models handle a wider range of input but can add latency. For high-volume, well-defined requests, a classic topic with fixed trigger phrases is still a valid choice."
  - q: "How do I see how long a Power Automate flow takes when my agent calls it?"
    a: "Open the flow's run history in Power Automate and look at the duration of each action to find the slow step. If a run takes longer than 100 seconds, the agent reports a FlowActionTimedOut error."
  - q: "Can I use express mode for every agent flow?"
    a: "No. Express mode is in preview and not meant for production use. It doesn't support Delay or webhook actions, and Microsoft advises against it for data-heavy flows, fire-and-forget flows without a response action, and flows that fail in testing because of variable size or memory limits."
  - q: "Do Dataverse knowledge settings change answer speed right away?"
    a: "Not always. Microsoft notes that updated glossary terms and definitions can take up to 15 minutes to become available. Wait before you retest, or you will measure the old configuration."
  - q: "Is a slow agent always a Copilot Studio problem?"
    a: "No. Many delays come from the systems the agent calls: a slow API, an unindexed query or a flow that returns thousands of rows. Compare the agent's response time with the duration of each tool call before you change the agent itself."
---

A Copilot Studio agent is usually slow because of what happens around the model, not the model itself: Power Automate flows that take too long, tools that return far more data than the answer needs, a long conversation history, or external lookups without a timeout. Measure where the time goes first, then trim flows, tool output and context.

## Why is my Copilot Studio agent slow?

A Copilot Studio agent is slow when it waits on work outside the agent or processes more context than it needs. Microsoft names cloud flows and generative orchestration as sources of latency. The table maps each common cause to a sign and a fix. The causes and fixes for flows, tool output and external lookups follow Microsoft guidance. The signs, the conversation-history row and the classic-topic fix are my own field experience, not Microsoft statements.

| Cause | How to spot it | Fix |
|---|---|---|
| Slow Power Automate flow | Long action durations in the flow run history | Respond early, return less data, or call a connector directly |
| Large tool results | Hundreds of rows or every column in the tool output | Filter at the source and return only the needed fields |
| Long conversation history | The same question is faster in a new conversation | Keep instructions and context short |
| External lookups and global variables | The agent waits on data from another system | Set a timeout and a default value |
| Generative orchestration | Delay on high-volume, well-defined requests | Consider a classic topic with fixed trigger phrases |

Flows used by an agent run synchronously, so the conversation waits until the flow responds. That is why the first step is measurement, not tuning.

## How do I find what slows down a Copilot Studio agent?

Split the response time into orchestration, knowledge retrieval and tool calls. Fix the largest part first.

1. **Start a new conversation and ask the same question.** If the new conversation is fast, accumulated context is the likely problem.
2. **Check flow durations.** Open the run history of each flow the agent calls and look at the duration per action.
3. **Check the tool output.** Look at each tool's output in a test run or the flow run history. If you see hundreds of rows or every column of a table, you found a cause.
4. **Repeat the test in each environment.** Data volume and policies often differ, so a flow that is fast in dev can be slow in production.

My rule of thumb: never change instructions or knowledge sources to fix speed until you know how many seconds the tools take. The bottleneck is usually one tool call, not the model.

## How do I fix slow Power Automate flows in Copilot Studio?

A flow used by an agent must return its answer fast and in real time. Microsoft's documentation states that the flow must respond to the agent within the **100-second action limit**. If it takes longer, the agent shows the error `FlowActionTimedOut`. The express mode article describes the window as two minutes. Plan for 100 seconds, the stricter value.

Fixes that Microsoft documents:

- **Respond early.** Put the **Respond to the agent** action as soon as the result is ready. Actions after it keep running up to the 30-day flow run duration limit without delaying the answer.
- **Return less data.** Optimize the query and the data you return from the back-end system.
- **Keep the response synchronous.** The **Asynchronous response** setting under **Networking** in the **Respond to the agent** action must be **Off**. Otherwise the agent can fail with error code 3000.
- **Use a lighter call where you can.** Microsoft suggests direct connector calls or the **Send HTTP request** node instead of cloud flows.
- **Cache what you already fetched.** Store retrieved values in variables instead of calling the same flow again in the same conversation.

For the wider decision between agent flows and cloud flows, see [Copilot Studio agent flows vs Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/).

### What is express mode for agent flows?

Express mode is a preview setting that makes agent flows run faster, so they are more likely to finish within the time limit. You turn it on in **Flows**, select the flow, then **Edit** in the **Details** section of the **Overview** page, and switch on **Express mode**.

Express mode comes with hard limits:

| Express mode limit | Value |
|---|---|
| Actions per flow run (loops count each iteration) | 100 |
| Items in an Apply to each loop | 100 |
| Iterations in a Do until loop | 100 |
| Variable content | 1,024 characters |
| Data per connector response | 64 KB |
| Delay and webhook actions | Not supported |

Microsoft advises against express mode for data-heavy flows and for fire-and-forget flows without a response action. Because it is in preview, Microsoft says it isn't meant for production use.

## How do I reduce tool output and context size?

To reduce tool output, configure every tool to return only the data the current task needs. This is the latency side of context engineering: less context in, faster answer out.

Practical steps:

- **Filter at the source.** Select only the columns you need and filter rows in the query, not in the agent.
- **Return a summary object, not a table.** A flow that returns a status and three fields is faster to process than one that returns the full record.
- **Describe Dataverse knowledge precisely.** A Dataverse knowledge source holds up to 15 tables. Pick only the tables the agent needs and add column synonyms and glossary terms, so the agent can pick the right column more reliably. Updated glossary terms can take up to 15 minutes to become available.
- **Keep instructions short.** Long instructions add context to every turn. See [Copilot Studio agent instructions and context engineering](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-instructions-context-engineering/) for a compact pattern.

My recommendation: give each tool a written output contract with the exact fields it returns. That keeps the payload small and makes answers more consistent. If the agent is fast but wrong, read [Copilot Studio agent hallucinating? Grounding fixes](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-hallucinating-grounding-fixes/) instead.

## What else affects Copilot Studio response time?

Quotas, timeouts and user feedback also affect response time. They are smaller levers than slow flows, but they decide whether users notice the delay.

- **Quotas and limits.** Copilot Studio applies requests per minute (RPM) and a limit on Power Platform requests within 24 hours. Under heavy load, throttling can add delay.
- **Timeouts for external context.** If global variables receive values from an external source, set the optional timeout in milliseconds and a default value, so the agent doesn't wait indefinitely.
- **Tell the user.** Send a short message at the start of a topic that the agent is looking something up, so a few seconds of silence don't look like a failure.
- **Voice and telephony.** For latency-sensitive, high-concurrency IVR call flows, Microsoft says Power Automate and agent flows shouldn't be the primary integration mechanism.

More background on the product is on the [Copilot Studio entity page](https://www.m365.fm/entity/copilot-studio/) and the [agent flows entity page](https://www.m365.fm/entity/agent-flows/).

## Sources

- [Best practices for improving conversational agent performance (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/conversational-agents-performance-improvement)
- [Speed up agent flow execution with express mode (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/agent-flow-express-mode)
- [Use flows with your agent (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-modify-use-with-agent)
- [Copilot Studio error codes (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/error-codes)
- [Add Dataverse tables as a knowledge source (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-dataverse)
- [Global variables (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-variables-bot)
