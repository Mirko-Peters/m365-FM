---
title: "GitHub Copilot Agent Mode in Visual Studio for .NET and Azure"
summary: "GitHub Copilot agent mode in Visual Studio plans and applies multi-file .NET changes, builds, reads errors and retries. Setup, review steps and Azure rules."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [github-copilot-agent-mode, visual-studio, dotnet, azure-functions, github-copilot-for-azure, azure-mcp-server]
video: LXXcYuH_U5s
video_title: "Stop Patchwork Debugging: GitHub Copilot Agent Mode for .NET & Azure"
video_date: 2026-10-28
keypoints:
  - "GitHub Copilot agent mode in Visual Studio needs Visual Studio 2022 version 17.14 or later and is selected in the Copilot Chat mode dropdown."
  - "Agent mode edits files, runs terminal commands and tools, watches build and test results, and keeps iterating until the goal is reached or it needs input."
  - "Agent mode can only change files in the open solution or its directory, but terminal commands run with the same permissions as Visual Studio."
  - "Every change can be reviewed per file and per chunk with Keep or Undo, and Restore on a checkpoint returns to the state before a prompt."
  - "GitHub Copilot for Azure adds Azure MCP Server tools to agent mode; Visual Studio 2026 needs the Azure and AI development workload."
  - "Support for the Azure Functions in-process model ended on November 10, 2026, so agent-generated function code should target the isolated worker model."
faq:
  - q: "Why don't I see the Agent option in Visual Studio Copilot Chat?"
    a: "Check Help > About Visual Studio for version 17.14 or later, then confirm Enable Agent mode in the chat pane under Tools > Options > All Settings > GitHub > Copilot > Copilot Chat and restart. If it is still missing, your Copilot administrator may have turned off the Editor preview features policy, which blocks agent mode in Visual Studio."
  - q: "Can agent mode deploy to my Azure subscription on its own?"
    a: "With GitHub Copilot for Azure enabled, agent mode can call Azure MCP Server tools, and what it can do depends on your Azure permissions. Microsoft advises telling the agent to wait for authorization, present a step-by-step plan and validate results before it acts on your Azure account."
  - q: "How do I undo everything the agent changed?"
    a: "Select Undo in the Total changes list to revert all edits since your last Keep or Undo, or select Restore next to a checkpoint to go back to the state before that prompt. Agent mode does not support stepwise undo or redo, so keep a clean Git state before large tasks."
  - q: "Is agent mode the same as the Copilot cloud agent on GitHub?"
    a: "No. Agent mode runs inside your IDE on your local solution and you review edits as they stream in. Copilot cloud agent works on GitHub in its own ephemeral environment powered by GitHub Actions, makes its changes on a branch and can open a pull request for you to review. Visual Studio 18.1 or later can also start cloud agent sessions from the agent picker. Use agent mode for interactive debugging and the cloud agent for well-defined tasks you can review later."
  - q: "Does agent mode replace code review and CI?"
    a: "No. Agent mode reduces the manual tracing and editing, but it can still pick the wrong file or pattern. Keep pull request review, unit tests and CI builds as mandatory gates for anything the agent writes."
---

GitHub Copilot agent mode in Visual Studio takes a task in plain language, finds the files involved in your .NET solution, edits them, runs builds and terminal commands, reads the errors and retries until the goal is met. In Visual Studio 2022 version 17.14 or later, you select **Agent** in Copilot Chat, approve tools when asked and review every change with Keep or Undo before you commit.

That makes it a fit for the bugs that live in three places at once: a service, its DI registration and a configuration file. This guide covers setup, a safe review loop and the Azure-specific rules that decide whether the result actually runs.

## What is GitHub Copilot agent mode in Visual Studio?

Agent mode is a Copilot Chat mode that works toward a goal instead of answering once. Microsoft describes it as determining the steps, making code edits, running terminal commands, invoking tools and applying changes across your codebase, then monitoring build results, unit-test failures or tool output and iterating.

You don't have to name the files. That is the main difference from inline suggestions, which complete a line, and from Ask mode, which only edits code when you select **Apply** or paste it yourself.

| Mode | What it does | Edits files | Use it for |
|---|---|---|---|
| Inline suggestions | Completes the line or block you type | Only where you accept | Writing code you already understand |
| Ask | Answers, explains, proposes code | No, unless you select Apply | Questions and small snippets |
| Plan agent | Explores the code with read-only tools and drafts a plan you refine | No, hands off with Implement plan | Larger features you want to scope first |
| Agent | Plans, edits across files, runs builds, tools and commands, retries | Yes, with Keep or Undo | Cross-file bugs, scaffolding, refactoring |

## How do you enable GitHub Copilot agent mode in Visual Studio?

You need Visual Studio 2022 version 17.14 or later and a GitHub Copilot subscription. Open the Copilot Chat window, select **Ask** to open the mode dropdown and pick **Agent**.

If Ask, Plan and Agent don't appear:

1. Check the version under **Help > About Visual Studio**.
2. Enable **Enable Agent mode in the chat pane** under **Tools > Options > All Settings > GitHub > Copilot > Copilot Chat**.
3. Restart Visual Studio.

Organizations control agent mode with the **Editor preview features** policy on the GitHub Copilot dashboard. If an admin turns it off, nobody on that subscription can use agent mode in Visual Studio. In Visual Studio 2026 version 18.11 and later you can also switch on the new Copilot chat experience, which needs a restart.

Before your first real task, add repository instructions so the agent follows your conventions. The setup is in [GitHub Copilot instructions, skills, MCP and custom agents](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-instructions-skills-mcp-and-custom-agents-setup/).

## How does agent mode fix cross-file errors in a .NET solution?

It treats the build output as feedback. When an edit or terminal command fails, Copilot detects the issue and acts again, and this repeats until the issue is resolved or it needs your input.

For C# and Razor, the **find_symbol** tool gives the agent language-aware navigation: references, types, declarations and scope. That is what lets it follow a failing call from a controller into a service and on to a missing registration in `Program.cs`, instead of patching the line the stack trace points at.

A prompt that works well names the symptom and the boundary:

> The solution fails to build after adding IReportService. Find every place the interface is used, register the implementation, fix the build and run the unit tests. Don't change public APIs.

For runtime exceptions, use the built-in debugger agent, `@debugger`. The agent mode article spells it `@debug`, and the Visual Studio 2022 agent list doesn't include it. Microsoft says it uses call stacks, variable state and diagnostic tools to diagnose errors across your solution. In Visual Studio 2026, `@test` generates unit tests tuned to your project's framework and patterns.

## How do you review and undo agent changes?

Every edit appears in the **Total changes** list in the chat window. **Keep** or **Undo** applies to all edits since your last Keep or Undo, and you can open each file to keep or undo single chunks. **Restore** next to a checkpoint returns the code to the state before that prompt. From version 18.6, a multi-file summary diff shows all changes in one tab.

Two limits matter for safety:

- Agent mode can only modify files in the solution or the open solution directory, and not files you excluded.
- Terminal commands run with the same permissions as the Visual Studio process and are **not** bound by those file limits.

Copilot asks before it runs a terminal command or a non-built-in tool. The **Allow** dropdown can approve a tool for the session, the solution or all future runs; reset those choices under **Tools > Options > All Settings > GitHub > Copilot > Tools**.

My rule of thumb: approve file edits generously, approve terminal commands one at a time, and never select "always allow" for anything that deploys or deletes.

## How do you use agent mode for Azure Functions and other Azure work?

Turn on GitHub Copilot for Azure. In Visual Studio it isn't a separate extension; it gives agent mode tools from the [Azure MCP Server](https://www.m365.fm/entity/azure-mcp-server/) to look up, deploy and troubleshoot Azure resources. Visual Studio 2026 needs the **Azure and AI development** workload. In Visual Studio 2022 the integration is in public preview: it needs version 17.14.30 or later with the Azure development workload, and the tools stay off until you enable them once. Include the word "Azure" in prompts so the agent calls those tools.

For [Azure Functions](https://www.m365.fm/entity/azure-functions/), check one thing before you accept generated code. Support for the in-process model ended on November 10, 2026. In the isolated worker model:

- Triggers and bindings are C# attributes from the `Microsoft.Azure.Functions.Worker.Extensions` packages, not hand-written `function.json` files.
- Services are registered in `Program.cs` through `builder.Services`.
- Host, trigger and binding settings belong in `host.json`; local environment variables go in `local.settings.json`.

My recommendation: put "isolated worker model" in your repository instructions. Older samples are full of in-process code, and an agent that copies them produces a function that builds but runs on an unsupported model.

Microsoft also advises constraining the agent before it touches your subscription: ask it to wait for authorization, show a step-by-step plan and validate the results. Never put secrets or connection strings in prompts or source code.

## When should you not use agent mode?

Skip it for one-line fixes where you already know the cause, since Ask or inline suggestions are faster. Be careful with tasks that mostly run in the terminal, such as migrations or deployments, because those commands carry your full permissions. For a defined task you want to review later as a pull request, the Copilot cloud agent on GitHub is the better fit; the [beginner's guide to GitHub Copilot](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-for-beginners-plans-setup-first-steps/) explains the difference.

Whatever the agent writes, unit tests, a local build and pull request review stay mandatory. Agent mode removes the tracing and the tab switching. It does not remove your responsibility for what ships.

## Sources

- https://learn.microsoft.com/en-us/visualstudio/ide/copilot-agent-mode?view=visualstudio
- https://learn.microsoft.com/en-us/visualstudio/ide/copilot-specialized-agents?view=visualstudio
- https://learn.microsoft.com/en-us/azure/developer/github-copilot-azure/introduction
- https://learn.microsoft.com/en-us/azure/azure-functions/dotnet-isolated-process-guide
- https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings
