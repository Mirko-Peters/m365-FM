---
title: "GitHub Copilot for Beginners: Plans, Setup and First Steps"
summary: "GitHub Copilot for beginners: which plan to pick under AI credit billing, how to set it up in VS Code, and when to use suggestions, Ask, Plan or Agent."
status: approved
publish: true
author: mirko-p
date: 2026-12-03
render: v2
topics: [github-copilot, vs-code, github-copilot-agent-mode, github-copilot-coding-agent, github]
video: uHn_H9nWsMI
video_title: "GitHub Copilot for Beginners: How to Use It Without Getting Burned"
video_date: 2026-12-02
keypoints:
  - "Copilot Free costs nothing and includes 2,000 code completions a month plus a small AI credit allowance with automatic model selection."
  - "Since June 1, 2026, Copilot usage is billed in GitHub AI Credits (1 credit = $0.01 USD), not premium requests."
  - "Code completions and next edit suggestions don't use AI credits and are unlimited on all paid plans."
  - "In VS Code, start setup from the Copilot icon in the Status Bar. Accounts without a plan are signed up for Copilot Free."
  - "Ask answers questions, Plan creates an implementation plan, and Agent works on a task on its own. Start with Ask."
  - "Since April 24, 2026, Free, Pro and Pro+ interaction data can be used for model training unless you opt out in your Copilot privacy settings."
faq:
  - q: "Is GitHub Copilot free for beginners?"
    a: "Yes. Copilot Free costs nothing and includes 2,000 code completions per month and an allowance of GitHub AI Credits for chat and agent use, with automatic model selection only. It's available to individuals who don't get Copilot through an organization. Verified students get the free Copilot Student plan, and verified teachers and maintainers of popular open source projects may qualify for free Copilot Pro."
  - q: "What are GitHub AI Credits?"
    a: "AI credits are how GitHub has billed Copilot usage since June 1, 2026, replacing premium requests. One credit equals $0.01 USD, and the cost of a chat or agent task depends on the model and the tokens used. Pro includes 1,500 credits a month, Pro+ 7,000, Max 20,000. Business and Enterprise include 1,900 and 3,900 credits per user, pooled across the organization."
  - q: "What is the difference between Ask and Agent in Copilot Chat?"
    a: "Ask answers coding questions and gives code suggestions in the chat. Agent takes a task and works through it on its own, opening files, making changes and running tools. Plan sits in between and creates a detailed implementation plan first. You switch between them in the agents dropdown at the bottom of the Chat view."
  - q: "Does GitHub use my code to train Copilot?"
    a: "On Copilot Free, Pro and Pro+, GitHub can use interaction data such as prompts, outputs and surrounding code for model training from April 24, 2026, unless you opt out under Privacy at github.com/settings/copilot. Copilot Business and Enterprise are excluded from this policy."
  - q: "Do I need Copilot Business as a single developer?"
    a: "No. Business and Enterprise are bought per seat by an organization and add central management, pooled credits and admin policies such as content exclusion. As an individual you choose between Free, Pro, Pro+ and Max."
---

GitHub Copilot for beginners comes down to three decisions in your first week: start on the Free plan, set it up in Visual Studio Code from the Copilot icon in the Status Bar, and begin with Ask before you let Agent change code. Copilot is an AI assistant that works inside your code editor, in the terminal and on GitHub.com.

## GitHub Copilot for beginners: which plan should you pick?

Start on Copilot Free, and move to Pro at $10 per month if you hit the limits on normal days. The most important change for anyone reading older tutorials: since June 1, 2026, GitHub bills Copilot usage in **GitHub AI Credits** instead of premium requests. One credit equals $0.01 USD, and a task's cost depends on the model and the tokens used. Guides that talk about 50 chat messages a month or premium request multipliers describe the old model.

| Plan | Price (US) | Included each month | Who it's for |
|---|---|---|---|
| Free | $0 | 2,000 completions, a small AI credit allowance (amount not published), auto model selection only | Trying Copilot |
| Student | $0 | AI credit allowance, auto model selection only | Verified students |
| Pro | $10 per month | 1,500 AI credits (1,000 base + 500 flex) | Daily individual use |
| Pro+ | $39 per month | 7,000 AI credits (3,900 base + 3,100 flex) | Heavy chat and agent users |
| Max | $100 per month | 20,000 AI credits (10,000 base + 10,000 flex) | Sustained, high-volume use |
| Business | $19 per granted seat | 1,900 AI credits per user, pooled | Organizations |
| Enterprise | $39 per granted seat | 3,900 AI credits per user, pooled | Organizations on GitHub Enterprise Cloud |

- **Completions are free on paid plans.** Code completions and next edit suggestions don't use AI credits and are unlimited on all paid plans. Chat, agent mode, Copilot CLI and the cloud agent do use credits.
- **Base before flex.** Each paid plan has fixed base credits plus a flex allotment that GitHub can change over time. Base credits are used first. Unused credits don't carry over, and the allowance resets on the first day of each calendar month.
- **Running out.** On an individual plan you can upgrade, set a budget for additional usage, or wait for the reset. In Business and Enterprise, extra paid usage is on by default. Admins can turn off the AI credits paid usage policy or set budgets. Usage beyond the pool is billed per credit.
- **Free is for individuals.** Copilot Free isn't available if you already get Copilot through an organization or enterprise.
- **Copilot access.** This admin billing option has no included credits, so all usage is metered from the start.

My recommendation: start on Free for two weeks. If you hit the completion cap or run out of credits on normal days, Pro at $10 is the obvious next step. Pro+ and Max only make sense once you use agent mode every day.

My rule of thumb for admins: if developers use Copilot on company code, give them a Business seat instead of personal Free or Pro accounts. Only then do content exclusion, central policies and the training-data exclusion apply automatically. Content exclusion doesn't cover Agent mode yet, so sensitive repositories need more than that one policy.

## How do you set up GitHub Copilot in VS Code?

Sign in from the Copilot icon in the Status Bar; an account without a plan gets Copilot Free. Setup takes a few minutes:

1. Install and open Visual Studio Code.
2. Hover over the **Copilot icon in the Status Bar** and select **Use AI Features**.
3. Choose a sign-in method and sign in with your GitHub account. If your employer gives you Copilot, use that account.
4. If the account has no Copilot plan, VS Code signs you up for **Copilot Free**. If it has one, VS Code uses it.

The Copilot status dashboard in the Status Bar shows how much of your monthly allowance you've used. If you're missing models your company pays for, check which GitHub account you're signed in with.

## Should you use inline suggestions, Ask, Plan or Agent?

Start with inline suggestions and Ask, and use Agent only when you're ready to review a larger set of changes. Many beginners go straight to Agent, which produces the most changes to review. Start at the top instead.

| Way of working | What happens | You stay in control by |
|---|---|---|
| Inline suggestions | Dimmed ghost text appears as you type, and next edit suggestions propose your next change | Pressing Tab to accept, Escape to dismiss, Ctrl+Right (Cmd+Right on Mac) to accept one word |
| Ask | Answers coding questions and suggests code in the chat | Copying only what you understand |
| Plan | Creates a detailed implementation plan for a task | Reviewing the plan before anything is built |
| Agent | Works through a task on its own: opens files, makes changes, runs tools | Reviewing every changed file before you keep it |

You switch between Ask, Plan and Agent with the **agents dropdown at the bottom of the Chat view**. For a quick question about the code in front of you, inline chat opens with Ctrl+I (Cmd+I on Mac) in the editor or terminal. For more on what Agent can do, see [GitHub Copilot agent mode](https://www.m365.fm/entity/github-copilot-agent-mode/).

There's also the **Copilot cloud agent** on GitHub.com, available on all paid plans. You assign an issue to Copilot, it works in an environment powered by GitHub Actions, and you get changes on a branch or a pull request to review. In Business and Enterprise an administrator has to enable the policy first.

My rule of thumb: inline suggestions when you know what you want to write, Ask when you want to understand something, Plan before any change that touches more than one file, and Agent only when you're ready to review a larger set of changes.

## How do you give Copilot the right context?

Most bad answers are context problems. Copilot works from what you show it: the active file, your selection and what you reference. In the chat you can type `#` to point at a file (`#file`), your whole project (`#codebase`) or terminal output (`#terminalSelection`). Type `/` to see the available slash commands.

Small, specific prompts with the right file attached beat one giant request in an empty file. Example: instead of "fix the login bug", select the error output in the terminal and ask "#terminalSelection why does validateToken throw here, and what is the smallest fix?"

## Privacy settings to check on day one

Since April 24, 2026, GitHub can use interaction data from **Copilot Free, Pro and Pro+** for model training. That includes prompts, outputs, code snippets and the code around your cursor. You can opt out at github.com/settings/copilot in the **Privacy** section. Business and Enterprise are excluded from this policy.

Organizations on Business or Enterprise also get **content exclusion**, which keeps chosen files or repositories away from Copilot. Note the gap GitHub documents: content exclusion doesn't yet apply in Agent mode (or the older Edit mode) of Copilot Chat. Separately, **code referencing** shows you when a suggestion matches public code on GitHub, or blocks it, depending on the policy on your account.

## Good first habits

- **Read before you accept.** Code that runs without errors can still do the wrong thing.
- **Keep secrets out.** Don't paste API keys, passwords or client code into a personal plan. If a key leaks, rotate it.
- **Watch your credits.** Long agent sessions and larger models use more credits.

## Next steps with GitHub Copilot

Once the basics feel routine, teach Copilot your project's conventions with instruction files, prompt files and skills (see [GitHub Copilot Instructions, Skills, MCP and Custom Agents: Setup Guide](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-instructions-skills-mcp-and-custom-agents-setup/)). If you prefer the terminal, continue with [GitHub Copilot CLI: Getting Started](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-cli-getting-started-agents-skills-and-instructions/).

## Related

- [GitHub Copilot](https://www.m365.fm/entity/github-copilot/)
- [Visual Studio Code](https://www.m365.fm/entity/vs-code/)
- [GitHub Copilot coding agent](https://www.m365.fm/entity/github-copilot-coding-agent/)

## Sources

- [Plans for GitHub Copilot (GitHub Docs)](https://docs.github.com/en/copilot/get-started/plans)
- [GitHub Copilot plans and pricing (GitHub)](https://github.com/features/copilot/plans)
- [Billing for individual Copilot plans (GitHub Docs)](https://docs.github.com/en/copilot/concepts/billing-and-usage/individuals/billing)
- [Usage-based billing for organizations and enterprises (GitHub Docs)](https://docs.github.com/copilot/concepts/billing/usage-based-billing-for-organizations-and-enterprises)
- [Asking GitHub Copilot questions in your IDE (GitHub Docs)](https://docs.github.com/en/copilot/how-tos/chat-with-copilot/chat-in-ide)
- [About Copilot cloud agent (GitHub Docs)](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent)
- [Content exclusion for GitHub Copilot (GitHub Docs)](https://docs.github.com/en/copilot/concepts/context/content-exclusion)
- [GitHub Copilot code referencing (GitHub Docs)](https://docs.github.com/en/copilot/concepts/completions/code-referencing)
- [Updates to GitHub Copilot interaction data usage policy (GitHub Blog)](https://github.blog/news-insights/company-news/updates-to-github-copilot-interaction-data-usage-policy/)
- [Set up GitHub Copilot in VS Code (VS Code docs)](https://code.visualstudio.com/docs/copilot/setup)
- [Inline suggestions in VS Code (VS Code docs)](https://code.visualstudio.com/docs/copilot/ai-powered-suggestions)
- [Chat in VS Code (VS Code docs)](https://code.visualstudio.com/docs/copilot/chat/copilot-chat)
