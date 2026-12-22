---
title: "GitHub Copilot SDK Explained: Persistent Agent Sessions"
summary: "The GitHub Copilot SDK embeds the Copilot CLI agent runtime in your own app, with resumable sessions, custom tools, hooks and MCP. How it works and its limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-21
render: v2
topics: [github-copilot-sdk, github-copilot-cli, agent-365, ai-agent, mcp]
video: bhoO8FLdnik
video_title: "Why Your AI Agents are Failing: From Chatbots to Fabric"
video_date: 2026-12-12
keypoints:
  - "The GitHub Copilot SDK exposes the same agent engine behind the GitHub Copilot CLI as a programmable interface for your own applications."
  - "The SDK talks to the Copilot CLI running in server mode over JSON-RPC and manages the CLI process lifecycle automatically."
  - "GitHub announced general availability of the Copilot SDK on June 2, 2026, with SDKs for TypeScript, Python, Go, .NET, Rust and Java."
  - "A session can only be resumed if you supply your own session ID at creation; otherwise the SDK generates a random ID."
  - "Session state is stored under ~/.copilot/session-state/{sessionId}/ and includes conversation history, tool call results and planning state."
  - "The SDK has no built-in session locking, so concurrent access to the same session is undefined."
  - "API keys and in-memory tool state are not persisted, so BYOK keys must be supplied again on resume."
faq:
  - q: "Do I need a GitHub Copilot subscription to use the Copilot SDK?"
    a: "Not always. GitHub's GA announcement says the SDK is available to existing Copilot subscribers, including Copilot Free for personal use. Without Copilot, you can use bring your own key (BYOK) with providers such as OpenAI, Microsoft Foundry or Anthropic."
  - q: "Can two devices work in the same Copilot SDK session at the same time?"
    a: "They can resume the same session ID, but GitHub documents no built-in session locking and says concurrent access is undefined. Put an application-level lock in front of the session, for example in Redis, and let only one client write at a time."
  - q: "Where does the Copilot SDK store session data in a container?"
    a: "Session state lives under ~/.copilot/session-state/ by default. In containers, GitHub recommends mounting that directory to persistent storage, otherwise a restarted container loses every session you meant to resume."
  - q: "How do I delete a Copilot SDK session for good?"
    a: "Call deleteSession with the session ID. It removes the stored data permanently and cannot be undone. disconnect only frees in-memory resources and keeps the data on disk so the session can be resumed."
  - q: "Does the Copilot SDK replace Microsoft Agent 365?"
    a: "No. The SDK is a runtime for building an agent into an app. Agent 365 is a Microsoft 365 platform for managing, governing and securing agents across the organization. One builds agents, the other governs them."
---

The GitHub Copilot SDK is a library that embeds the agent runtime behind the GitHub Copilot CLI in your own application. It gives your app planning, tool calling and streaming, and it is generally available for TypeScript, Python, Go, .NET, Rust and Java. Each conversation lives in a session you can resume later, on another client or after a restart, if you set the session ID yourself.

Many agents fail because they forget everything when the window closes. The Copilot SDK treats a session as a stored object, not a chat tab. That design explains most of what it can and cannot do. If you are still unsure what separates an agent from a chatbot, read [what an AI agent is and how it differs from a chatbot](https://www.m365.fm/community/u/mirko-p/blog/what-is-an-ai-agent-vs-chatbot/) first.

## What is the GitHub Copilot SDK?

The [GitHub Copilot SDK](https://www.m365.fm/entity/github-copilot-sdk/) is a multi-platform library that exposes the same engine as the Copilot CLI as a programmable interface. Microsoft Learn describes the flow as: your application, the SDK client, JSON-RPC, then the Copilot CLI in server mode. The SDK starts and stops that CLI process for you.

GitHub announced general availability on June 2, 2026. At GA, the SDK ships for six languages: TypeScript, Python, Go, .NET, Rust and Java. Note that the Microsoft Learn training module still says "Technical Preview" and lists four languages; the GitHub changelog is the newer source.

Core building blocks:

- **Sessions**: a `CopilotSession` holds one conversation or task, with its own history, model configuration, tools and system prompt.
- **Custom tools**: you register a handler, the model asks for it, the SDK calls your code and feeds the result back.
- **MCP servers**: local (stdio) or remote (HTTP/SSE) Model Context Protocol servers are attached per session with the `mcpServers` option.
- **Hooks**: `OnPreToolUse`, `OnPostToolUse`, `OnUserPromptSubmitted`, `OnErrorOccurred`, `OnSessionStart` and `OnSessionEnd` for permission checks, logging and guardrails.
- **Authentication**: a signed-in GitHub user, a GitHub OAuth app, token environment variables, or bring your own key (BYOK).

If you already use the CLI, the mental model carries over directly. See [getting started with GitHub Copilot CLI](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-cli-getting-started-agents-skills-and-instructions/).

## How does session persistence work in the GitHub Copilot SDK?

A session is resumable only if you give it your own ID when you create it. Without a `sessionId`, the SDK generates a random one and you cannot get back to that conversation.

To make a session resumable, pass your own ID at creation and resume it by that ID later. The method names follow each language's style:

| Language | Create | Resume |
|---|---|---|
| TypeScript | `createSession` with `sessionId` | `resumeSession` |
| Python | `create_session(session_id=...)` | `resume_session` |
| Go | `CreateSession` with `SessionID` | `ResumeSession` |
| C# | `CreateSessionAsync` with `SessionId` | `ResumeSessionAsync` |

Per GitHub's documentation, state is written to `~/.copilot/session-state/{sessionId}/` with `checkpoints/`, `plan.md` and `files/`. The SDK persists conversation history, tool call results, the agent's planning state and session artifacts. It does not persist API keys or in-memory tool state, so you must pass the BYOK provider configuration again when you resume.

### What happens to long-running sessions?

Long sessions hit the context window. With `infiniteSessions` enabled, the SDK compacts context in the background. The thresholds, such as `backgroundCompactionThreshold: 0.80` and `bufferExhaustionThreshold: 0.95`, are utilization ratios between 0 and 1, not token counts.

### What is the difference between disconnect and deleteSession?

`disconnect()` frees memory and keeps the data on disk for later. `deleteSession(sessionId)` removes it permanently. `destroy()` is deprecated in favor of `disconnect()`. Sessions have no idle timeout by default. `sessionIdleTimeoutSeconds` turns one on, but only when the SDK spawned the runtime.

## Can you resume a GitHub Copilot SDK session on another device?

Yes, with conditions. GitHub documents resuming from a different client instance or after a restart, and the GA release added better support for multiple clients contributing tools and permissions to the same session. This is the "start on the laptop, continue elsewhere" pattern the video describes.

The conditions matter more than the feature itself:

- **No locking.** Concurrent access to one session is undefined. GitHub suggests an application-level lock.
- **Shared storage.** Every client must reach the same session-state directory. In containers, mount it to persistent storage.
- **Multi-tenancy.** GitHub recommends one CLI server per user. A shared server needs unique per-user session IDs and your own access control.
- **Stateless tools.** Tool state in memory is gone after resume, so tools should persist what they need themselves.

My rule of thumb: derive session IDs from something you can authorize, such as user plus task ID, never from a guessable counter. Whoever knows the ID on a shared server can resume the history.

## Is the GitHub Copilot SDK sandboxed?

No, not by default. GitHub's local sandboxing, powered by Microsoft eXecution Container (MXC), uses Seatbelt on macOS, bubblewrap on Linux and the BaseContainer tier of the ProcessContainer backend on Windows. Local sandboxing is off by default, so until you enable it, shell commands run with your full user access. GitHub documents it for Copilot CLI (experimental) and the GitHub Copilot app (public preview). The page does not mention the SDK. Cloud sandboxes run a whole session in an isolated, ephemeral Linux environment and are also in public preview.

My recommendation: treat your SDK host process as the boundary. Run it under a low-privilege account or container, limit `availableTools` per session, and use `OnPreToolUse` to block or approve risky calls.

## GitHub Copilot SDK vs. Microsoft Agent 365

The SDK builds an agent; [Agent 365](https://www.m365.fm/entity/agent-365/) governs agents. Microsoft Learn calls Agent 365 "the observability platform for AI", built on management, governance, security and business value. Its registry in the Microsoft 365 admin center lists agents from Microsoft, partners and your own teams, and Microsoft Entra controls what each agent can access. Agent 365 is generally available for the Commercial segment and licensed per user.

| Question | GitHub Copilot SDK | Microsoft Agent 365 |
|---|---|---|
| What it is | Agent runtime library for your app | Platform to manage and govern agents |
| Who uses it | Developers | Admins, security and governance teams |
| Memory and state | Resumable sessions on disk | Not its job |
| Identity and access | GitHub auth or BYOK | Microsoft Entra controls agent access |
| Inventory | None | Agent registry and Agent Map |

For the identity side, see [Agent 365 and Microsoft Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/).

## Sources

- [What is the GitHub Copilot SDK? (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/develop-ai-enabled-apps-using-github-copilot-sdk/3-what-github-copilot-sdk)
- [Copilot SDK is now generally available (GitHub Changelog)](https://github.blog/changelog/2026-06-02-copilot-sdk-is-now-generally-available/)
- [Session persistence (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/session-persistence)
- [Using MCP servers with the GitHub Copilot SDK (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/mcp)
- [About cloud and local sandboxes (GitHub Docs)](https://docs.github.com/en/copilot/concepts/about-cloud-and-local-sandboxes)
- [Microsoft Agent 365 overview (Microsoft Learn)](https://learn.microsoft.com/microsoft-agent-365/overview)
