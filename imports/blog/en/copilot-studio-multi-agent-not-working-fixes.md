---
title: "Copilot Studio Multi-Agent Not Working? Causes and Fixes"
summary: "Copilot Studio multi-agent not working usually means classic orchestration, vague agent descriptions, shared knowledge or chatty subagents. How to fix each."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [copilot-studio, connected-agents, generative-orchestration, multi-agent-architecture]
video: jdcG1F48WEo
video_title: "Why Your AI Agent Fails: The Secret to Multi-Agent Orchestration"
video_date: 2026-12-04
keypoints:
  - "Child agents and connected agents only work with generative orchestration. Under classic orchestration, Microsoft lists them as not applicable."
  - "With generative orchestration, the parent agent picks child and connected agents by their description, so vague or overlapping descriptions cause wrong routing."
  - "Microsoft Learn says tool selection can degrade when a main agent has more than 30 to 40 choices of action, counting tools, topics and other agents."
  - "By default a subagent can message the user on its own. Duplicate replies are fixed in the subagent's instructions and outputs, not only in the parent."
  - "Give each subagent its own knowledge source. If two read the same documents, one answers first and the other repeats it or skips its search."
  - "An agent that already has connected agents can't also be used as a connected agent by a second main agent."
faq:
  - q: "Why does my parent agent answer the question itself instead of calling the specialist?"
    a: "The parent decides from descriptions. If the parent's own knowledge or a topic matches the request about as well as the specialist's description does, the parent may never hand off. Make the specialist's description specific about what it handles and remove overlapping knowledge from the parent."
  - q: "Does a connected agent see the whole conversation?"
    a: "A connected agent has a setting called Pass conversation history to this agent. Clear that box when you want the connected agent to get only the explicit task the main agent sends; Microsoft advises checking the setting rather than assuming history is passed. A child agent always gets the parent's context."
  - q: "Can I redirect to a Fabric data agent from a topic?"
    a: "No. Microsoft Learn lists it as a known limitation: you can't currently redirect to Fabric data agents with the Redirect node in a topic. Let the orchestrator call the Fabric data agent by its description instead."
  - q: "Why does my connected agent fail when it needs the user to sign in?"
    a: "Microsoft Learn documents that you can't call a connected agent that requires user sign-in from a main agent that uses Generic OAuth 2.0 token passthrough authentication. Check the main agent's authentication setting before you look for other causes."
  - q: "How do I find out which agent was called in a conversation?"
    a: "A connected agent is a separate agent, so it has its own transcripts. Microsoft advises logging when a connected agent was invoked and what it did, and correlating parent and connected sessions through the identifiers in the telemetry."
---

When a Copilot Studio multi-agent setup is not working, the cause is almost always configuration, not the model. The parent agent never hands off, picks the wrong specialist, or the user gets two or three partial answers. Check four things first: orchestration mode, agent descriptions, overlapping knowledge sources and the subagent's instructions about talking to the user.

## Why is my Copilot Studio multi-agent setup not working?

Most failures trace back to one of seven causes. The table maps the symptom you see in the test pane to the likely cause and the first fix.

| Symptom | Likely cause | First fix |
|---|---|---|
| Parent never calls any other agent | Agent runs on classic orchestration | Turn on generative orchestration |
| Wrong specialist gets the request | Vague or similar descriptions | Rewrite descriptions: what it handles, what it doesn't |
| Connected agent missing or changes ignored | Not published, in another environment, or connections turned off | Publish it and check its settings |
| Routing got worse as the agent grew | More than 30 to 40 choices of action | Group tools into a child or connected agent |
| Two or three replies to one question | Subagents message the user directly | Tell subagents to stay silent, add outputs |
| Second specialist adds nothing | Both read the same knowledge | One distinct source per subagent |
| Connected agent does more than expected | It has rights the parent doesn't | Put a check or user consent in front of the call |

## Why does the parent agent not hand off to other agents?

Usually because the agent runs on classic orchestration. Child and connected agents only work with generative orchestration.

Microsoft Learn compares both modes: under generative orchestration "the agent selects child and connected agents based on their description"; under classic orchestration, they are marked "Not applicable". Classic mode matches the user's words against topic trigger phrases and nothing else.

New agents use generative orchestration by default, with two exceptions: an agent created from a prebuilt agent takes that agent's setting, and if an admin turns off generative orchestration in an environment, agents there can only use classic. To check, open the agent's **Settings**, go to **Generative AI**, and under **Orchestration** set "Use generative AI orchestration for your agent's responses?" to **Yes**.

## Why can't I add or update a connected agent?

A Copilot Studio agent can only be connected when it meets four conditions from Microsoft Learn:

- It's in the same environment as the main agent.
- It's published. The main agent only uses the latest version of a connected agent after that agent is published, so unpublished changes look like they're being ignored.
- **Let other agents connect to and use this one** is turned on in its **Settings**. It's on by default, so check whether someone turned it off.
- You own the agent or it's shared with you. Depending on your authentication setup, you might also need to share it with the main agent's end users so it works at runtime.

## Why does the parent route to the wrong specialist?

Because the parent decides by reading descriptions. Microsoft Learn calls the description of topics, tools, agents and knowledge sources "the most important factor" in that decision.

The multi-agent guidance is explicit: "If descriptions are vague, identical, or inaccurate, the parent can't make good routing decisions." Its example of a bad description is "This agent can help with questions." Good ones name the source and the audience, such as "Searches HR policy documents for employee-related questions."

Size matters too. Microsoft Learn says the ability to tell tools apart can degrade when a main agent has more than 30 to 40 choices of action, counting tools, topics and other agents. A smaller set of choices with similar descriptions can cause the same problem, so sharpen descriptions before you split.

My rule of thumb: every description gets one sentence on what the agent does and one on what it leaves to others. If you can't write the second sentence, the boundary between two agents isn't clear yet. For topic-level routing problems, our [generative orchestration debugging checklist](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-generative-orchestration-wrong-topic-trigger-debugging/) covers the activity map and trigger order.

## How do you stop duplicate replies from subagents?

Tell each subagent to stay silent and return its result through outputs. A rule in the parent alone is not enough.

Microsoft Learn states that "by default, a subagent can message the user on its own while it runs", and the **After running** completion setting doesn't prevent that. The subagent design page goes further: telling the parent "You're the only agent that talks to the user" doesn't work, because the parent can't stop a running subagent.

What works, according to Microsoft's guidance:

- **Subagent instructions:** "Do NOT reply or communicate with the user directly." Microsoft's multi-agent guidance notes that the platform uses strong language (MUST, DO NOT, NEVER) in its own instructions, and softly worded instructions lose priority when they conflict.
- **A scoping input:** an input such as `scopedRequest` that tells the subagent which part of the request it owns.
- **Outputs:** return `findings` for the parent to deliver, and an `answered` flag so the parent doesn't answer the same thing again.
- **Connected agent context:** clear **Pass conversation history to this agent** when the connected agent should work only from the explicit task the parent sends. Microsoft advises checking this setting instead of assuming the history is passed. A child agent always receives the parent's context.

## Why does a second specialist add nothing?

Because both specialists search the same documents. Microsoft Learn describes the effect: one subagent finds the answer first, and the second "either returns duplicate results or skips its search entirely."

Give each subagent its own SharePoint site, Dataverse table or document set. If you only have one knowledge source, Microsoft recommends a single agent with knowledge rather than two subagents.

My recommendation: before adding a specialist, write down its one job, its one knowledge source and its one owner. If any of the three is shared with another agent, fix that first.

## Which Copilot Studio multi-agent limits cause errors?

Three of the known limitations on the Learn page for adding other agents explain errors that look like bugs:

- An agent used as a main agent with connected agents can't also be a connected agent for a second main agent. Agents without connected agents can be reused by many main agents.
- You can't redirect to Fabric data agents with the **Redirect** node in a topic.
- You can't call a connected agent that requires user sign-in from a main agent that uses Generic OAuth 2.0 token passthrough authentication.

Also check preview status. Connections to agents built with Microsoft Foundry, Microsoft Fabric and the Microsoft 365 Agents SDK are in public preview. More on reusable agents is in the [connected agents](https://www.m365.fm/entity/connected-agents/) entry.

## How do you test a multi-agent setup?

Test the questions that fit none of your specialists. Microsoft suggests asking about something unrelated, such as the weather when your agents cover HR and IT, and checking that the parent handles "both agents found nothing" gracefully instead of inventing an answer.

Then check security. A connected agent "might have access to things the parent agent doesn't", so Microsoft advises treating the call like any other powerful action, with checks or user consent when it does something sensitive. Because connected agents keep separate transcripts, log when one was invoked and correlate the sessions through telemetry identifiers. For a test routine you can repeat after every change, see [how to test AI agents in a repeatable way](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/).

## Sources

- [Add other agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-add-other-agents)
- [Multi-agent orchestration patterns and best practices (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/multi-agent-patterns)
- [Design subagents that avoid duplicate messages (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-orchestration-subagents)
- [Orchestrate agent behavior with generative AI (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions)
- [Connect to an existing Copilot Studio agent (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-copilot-studio-agent)
