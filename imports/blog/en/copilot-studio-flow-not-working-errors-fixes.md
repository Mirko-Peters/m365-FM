---
title: "Copilot Studio Flow Not Working? Error Codes, Causes and Fixes"
summary: "Copilot Studio flow not working? Check trigger, solution, the 100-second limit, connections, data policy and output schema, matched to Microsoft's error codes."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [copilot-studio, power-automate, agent-flows, connector, dlp, copilot-credits]
video: s6SgKJO8nuY
video_title: "Why Copilot Fails Without Power Automate: The ROI Secret"
video_date: 2026-12-29
keypoints:
  - "A Copilot Studio agent can only use a flow that has the When an agent calls the flow trigger, a Respond to the agent action and a place in a solution in the same environment."
  - "FlowActionTimedOut means the flow took more than 100 seconds to return a result to the Copilot Studio agent."
  - "Error code 3000 can appear when Asynchronous response is turned on in the flow's Respond to the agent action."
  - "FlowActionBadRequest usually points to a mismatch between the flow's inputs or outputs and what the agent expects, or to an empty input value."
  - "FlowActionForbidden can mean an expired connection, missing run-only permissions, missing access to a resource or too few Copilot Credits."
  - "Data policy enforcement for Copilot Studio agents has applied to all tenants since early 2025, and exemptions are no longer supported."
faq:
  - q: "Why does my flow work in the test pane but fail for users?"
    a: "Check credits and connections first. Microsoft says a lack of Copilot Credits doesn't block an agent flow called from the agent's test chat, but it can block the same flow in a live channel. Users may also lack a valid connection or access to the data that you have as the maker."
  - q: "Why does Teams still show the error after I fixed the flow?"
    a: "Teams sometimes caches an outdated version of the agent conversation. Republish the agent, then type start over in the chat and begin a new conversation. If the error stays, Microsoft suggests entering /debug clearstate in the Teams chat to reset the conversation state."
  - q: "Can an agent start a flow that waits for an approval?"
    a: "Yes, but the agent shouldn't wait for the decision. Place Respond to the agent before the approval step and tell the user that the request was submitted. Actions after the response can continue for up to 30 days, the flow run duration limit."
  - q: "Which data types can I pass from an agent topic to a flow?"
    a: "The FlowActionBadRequest message in Microsoft's error reference lists Text, Boolean and Numbers as the only supported types when invoking Power Automate. My recommendation for a table or record is to convert it to a JSON text value and parse it inside the flow."
---

A Copilot Studio flow is usually not working for one of six reasons: the wrong trigger or response action, a missing solution, a response slower than 100 seconds, a connection problem, a data policy block or a changed output schema. Read the error code in the test pane first, because it narrows down the cause.

This guide covers agents and agent flows on the Copilot Studio **standard harness**.

## What does each Copilot Studio flow error mean?

Each flow error code points to one cause or a small group of causes. Makers see the code and its context when they test the agent in the test pane.

| Symptom or code | Likely cause | First fix |
|---|---|---|
| Flow missing from the tool list | Wrong trigger, unpublished, not in a solution or in another environment | Check the four requirements below |
| Error code 3000 | Flow responds asynchronously | Set **Asynchronous response** to **Off** |
| `FlowActionTimedOut` | More than 100 seconds before the response | Respond earlier, return less data |
| `FlowActionBadRequest` | Input or output mismatch, unsupported type or null input | Refresh the flow in the topic, then republish |
| `FlowActionException` | Expected output is missing from the response or schema | Refresh the flow and return every declared output |
| `FlowActionBadGateway` | An action failed, or the flow ended without a response | Open the run history and fix the failed action |
| `FlowActionForbidden` | Connection, permission or Copilot Credits | Read the error details |
| `FlowActionInsufficientCredits` | Environment lacks Copilot Credits | Ask an admin to allocate credits |
| `FlowMakerConnectionBlocked` | Admin doesn't allow maker connections | Share the flow with run-only permissions |
| `DataLossPreventionViolation` | Sign-in required, or connectors blocked or in different data groups | Open the violation details |
| `HTTP429TooManyRequests` | Throttling | Lower concurrency, add backoff |

## Did the flow run at all?

Check the flow's run history before changing anything:

- **No run:** Check the tool setup, permissions, credits and data policy.
- **A run exists:** Check the failed action, duration and outputs.

## Why is my flow not showing up as a tool in Copilot Studio?

A flow must meet the requirements for agent use. Check these four points:

1. The flow starts with **When an agent calls the flow** and contains **Respond to the agent**.
2. **Asynchronous response** is **Off** in the settings of the response action, under **Networking**.
3. The flow is in a solution in the same Power Platform environment as the agent. The **Default Solution** is enough.
4. The flow is published. The tool picker lists published flows.

Then select **Tools** > **Add a tool** > **Flow** in the agent. The Copilot Studio **Flows** page isn't the place to check: it doesn't show Power Automate cloud flows.

### What if all requirements are met and the flow is still missing?

In August 2026, two makers in the Microsoft Tech Community reported that their Power Automate flows appeared only after they changed the flow's plan to **Copilot Studio**. Another user couldn't reproduce the problem, and Learn doesn't list this as a requirement. Treat it as a last resort: changing the plan converts the cloud flow to an agent flow, and you can't reverse it. The [comparison of agent flows and cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/) explains the billing change.

## Why does a Copilot Studio flow time out after 100 seconds?

A Copilot Studio flow times out when it needs more than 100 seconds to return a result to the agent. The agent then reports `FlowActionTimedOut`. Don't confuse this with Power Automate's general 120-second limit for synchronous requests; for agents, plan for 100 seconds.

Move **Respond to the agent** up to the point where the answer is known. Later actions can keep running for up to 30 days. For a long job, return a confirmation first and deliver the result by email or Teams message.

Don't turn on **Asynchronous response** to gain time. Learn names it as a possible cause of error code 3000 ("Something unexpected happened"). If the flow is only slow, use the [fixes for slow Copilot Studio agents](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-slow-response-fixes/).

## Why does the flow work for me but not for other users?

The flow probably depends on your connection, or other users lack access to the data. The error details of `FlowActionForbidden` narrow down the cause.

- **Invalid connection:** Repair expired connections.
- **User credentials:** If a cloud flow runs with the user's credentials, share it with run-only permissions. Agent flows don't offer these in Copilot Studio.
- **Maker credentials blocked:** Admins can allow only end-user credentials for an environment. Each user must then sign in to the connections the flow uses, and agents that run in the background without a user fail.
- **Copilot Credits:** If you see `FlowActionInsufficientCredits` or `InsufficientMcsCredits`, an admin has to make credits available to the environment.

My recommendation: don't solve an access error by switching to the maker's connection. Use that only for shared data that all users of the agent may see.

## How do data policies block a flow or connector?

A data policy blocks an agent when a connector is in the **Blocked** group or when connectors from different data groups are combined. In the **Add a tool** pane, a blocked tool appears unavailable, and its information icon shows which policy blocks it.

If the violation appears later, the **Publish** button becomes unavailable. Open the **Channels** page, expand the error link and select **Download** to get a file with one row per violation.

Agent exemptions are no longer supported. A policy can also [suspend the flow itself](https://learn.microsoft.com/en-us/power-platform/admin/dlp-impact-policies-apps-flows), so check its status in Power Automate.

## How do you fix FlowActionBadRequest and missing outputs?

Refresh the flow in the agent after every change to its inputs or outputs. In the topic, select the ellipsis (**...**) on the **Action** node, choose **Refresh**, compare the parameters, then save and republish the agent. If you see `BindingKeyNotFoundError` and a refresh doesn't help, remove the flow and add it again.

Three rules prevent most of these errors:

- **Same outputs everywhere.** You can use **Respond to the agent** in several branches, but each one must have the same outputs.
- **Respond on failure too.** Every path, including error handling, must reach a response action. Otherwise you risk `FlowActionBadGateway`.
- **Handle empty inputs.** Null values can trigger `FlowActionBadRequest`.

If a custom connector operation was renamed or removed, the agent reports `ConnectorOperationNotFound`. Refresh the action, check the operation ID and publish again.

## Can parallel runs fix a slow flow?

**Apply to each** runs one item at a time by default, so parallel runs can bring a slow loop under 100 seconds. Too many parallel calls can cause error 429.

The maximum is 50 parallel runs. The video names this limit too, so its example of 500 items at once isn't possible. Start low and measure; see [Apply to each concurrency](https://www.m365.fm/community/u/mirko-p/blog/control-concurrency-apply-to-each-loops-power-automate-limits/).

Be careful with concurrency control on the trigger. Extra runs then wait in a queue, and you can't undo it without deleting and re-adding the trigger. Retries also use up part of the 100 seconds, so check the [Power Automate retry policy](https://www.m365.fm/community/u/mirko-p/blog/power-automate-retry-policy-defaults-settings/) of slow actions.

## Sources

- [Resolve agent error codes in Copilot Studio](https://learn.microsoft.com/en-us/troubleshoot/power-platform/copilot-studio/authoring/error-codes)
- [FlowActionBadRequest agent error in channels](https://learn.microsoft.com/en-gb/troubleshoot/power-platform/copilot-studio/channels/agent-flow-action-bad-request)
- [Usage limit and agent unavailable errors](https://learn.microsoft.com/en-us/troubleshoot/power-platform/copilot-studio/licensing/throttling-errors-agents)
- [Modify an existing flow to use with an agent](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-modify-use-with-agent)
- [Create an agent flow as a tool](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-flow-create)
- [Call an agent flow](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-use-flow)
- [Agent flows FAQ](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-faqs)
- [Add tools to custom agents](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent)
- [Control maker-provided credentials](https://learn.microsoft.com/en-us/microsoft-copilot-studio/configure-no-maker-authentication)
- [Configure data policies for agents](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention)
- [Impact of data policies on apps and flows](https://learn.microsoft.com/en-us/power-platform/admin/dlp-impact-policies-apps-flows)
- [Agent flows overview: convert a cloud flow](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview)
- [Billing rates and management: agent flow enforcement](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
- [Share a cloud flow](https://learn.microsoft.com/en-us/power-automate/create-team-flows)
- [Limits of automated, scheduled, and instant flows](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Tech Community: Power Automate flows not appearing in Tools](https://techcommunity.microsoft.com/discussions/copilot-studio/power-automate-flows-created-outside-copilot-studio-not-appearing-in-tools/4547094)
