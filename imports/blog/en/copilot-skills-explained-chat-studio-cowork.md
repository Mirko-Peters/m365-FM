---
title: "Copilot Skills Explained: Chat, Studio and Cowork Compared"
summary: "Copilot skills are reusable SKILL.md packages for one repeatable task. Where they work in Chat, Agent Builder, Studio and Cowork, and their limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [agent-skill, copilot, copilot-chat, copilot-studio, copilot-cowork, copilot-agent-builder]
video: vIBwSTCcNo0
video_title: "Microsoft Copilot Skills Explained: Agents vs. Studio vs. Cowork"
video_date: 2026-12-14
keypoints:
  - "A Copilot skill packages task-specific instructions, quality criteria and optional supporting files or scripts so users don't repeat the same workflow in every conversation."
  - "Every skill needs a SKILL.md file with YAML front matter that contains a name and a description; the description tells Copilot when to use the skill."
  - "Skills in Microsoft 365 Copilot Chat are generally available, but only for Microsoft Copilot (Premium) users, not Copilot Chat (Basic) users."
  - "In Agent Builder you can add up to eight skills per declarative agent, each as a .zip package of up to 50 MB."
  - "Copilot Cowork reads custom skills from the OneDrive folder /Documents/Cowork/skills/ and allows up to 50 custom skills per user."
  - "In Copilot Studio, instructions set general agent behavior, tools call external services, and skills add reusable task-specific capabilities."
faq:
  - q: "Is a Copilot skill the same as a Copilot agent?"
    a: "No. An agent is a complete assistant with its own instructions, knowledge and tools. A skill is a smaller package for one task that Copilot Chat can use directly, or that you add to a declarative agent or a Copilot Studio agent. Microsoft Learn notes you can author a skill for Copilot Chat without creating a declarative agent."
  - q: "Can I stop Copilot from using a skill automatically?"
    a: "Yes. Open Agents & Skills, select the skill and turn off the setting Let Copilot use this skill automatically. You can still select the skill explicitly when you want it."
  - q: "Can a skill run scripts?"
    a: "Yes, a skill can include scripts next to SKILL.md. Microsoft Learn sets clear runtime limits for Copilot Chat skills: no network access except during browser use, no package installation at runtime, and no authenticated network calls. Only packages already in the runtime are available."
  - q: "Does Microsoft check the quality of my custom skills?"
    a: "No. The Copilot Cowork FAQ states that Microsoft doesn't validate custom skills created by users and asks you to review their outputs carefully. Test every skill with real inputs before you share it."
  - q: "Do skills cost extra?"
    a: "It depends on where they run. Cowork uses usage-based billing, and skill calls count toward consumption. In Copilot Studio, agents built on the Microsoft Copilot harness use usage-based billing, so building, testing and using them can consume Copilot Credits."
---

Copilot skills are reusable instruction packages that teach Copilot one repeatable task, such as turning meeting notes into a fixed summary format. Each skill is a `SKILL.md` file with a name, a description that says when to use it, and step-by-step instructions, plus optional templates and scripts. A skill is not an agent: it adds one task to Copilot Chat or to an agent. The same format works in Copilot Chat, Agent Builder, Copilot Studio and Copilot Cowork.

## What are Copilot skills?

A Copilot skill is a packaged task description that Copilot uses when a request matches it or when you select it. Microsoft Learn defines it this way: "A skill packages task-specific instructions, quality criteria, and optional supporting files or scripts so users don't need to repeat the same workflow in each conversation."

Every skill has three parts:

- **Name:** 1 to 64 lowercase letters, numbers and hyphens, with no leading, trailing or consecutive hyphens, for example `meeting-notes-summary`.
- **Description:** 1 to 1,024 characters. It tells Copilot which requests should activate the skill.
- **Instructions:** the Markdown body of `SKILL.md` with steps, output format and rules.

A minimal `SKILL.md` looks like this:

```markdown
---
name: meeting-notes-summary
description: Use when a user uploads a meeting transcript and asks for a summary.
---

1. Summarize the meeting in five bullet points.
2. List decisions and action items with owners.
3. Flag unclear items instead of guessing.
```

You can let Copilot pick a skill automatically or select it yourself. The setting **Let Copilot use this skill automatically** controls that per skill.

## Where can you use Copilot skills?

Skills live in four places in Microsoft 365, and each one packages them slightly differently. The format is the same `SKILL.md` everywhere. What changes is who creates the skill, how much control you get and how it is billed.

| Home | How you create a skill | Limits from Microsoft | Best for |
|---|---|---|---|
| Copilot Chat | Describe a workflow in chat, then review it in the skill builder, or upload `SKILL.md` or a ZIP | Microsoft Copilot (Premium) users only; keep `SKILL.md` under 20,000 characters | Personal, repeatable tasks |
| Agent Builder (declarative agent) | Ask Agent Builder for a reusable workflow, or upload a `.zip` under **Configure** > **Skills** > **Add** | Up to 8 skills per agent, `.zip` up to 50 MB | Shared helpers for a team |
| Copilot Studio | **Build** tab > **Skills** > **Add skill**: upload, **Create from blank** or **Generate with AI** | Needs an agent on the Microsoft Copilot harness; building, testing and using it can consume Copilot Credits | Agents with tools, knowledge and governance |
| Copilot Cowork | **Add** > **New skill** (guided), **Add** > **Upload**, or a `SKILL.md` in OneDrive | Up to 50 custom skills in the OneDrive skills folder; `.md` up to 1 MB, archive up to 10 MB compressed | Delegated multi-step work |

My rule of thumb: start in Copilot Chat. Move a skill into an agent only when other people need the same behavior, and into Copilot Studio only when the skill needs tools, connectors or admin control. The [Agent Builder vs Copilot Studio comparison](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/) covers that second step in detail.

### How do skills work in Copilot Cowork?

Copilot Cowork reads custom skills from your OneDrive. The Cowork FAQ describes the path as a subfolder of `/Documents/Cowork/skills/`, for example `/Documents/Cowork/skills/weekly-report/SKILL.md`. Cowork discovers these skills at the start of each session.

You can also select **Add** > **New skill** to start a guided conversation that helps you write and save a new skill. Uploaded skills are validated and saved to your OneDrive. If a skill with the same name exists, Cowork keeps both and numbers the new one. For the bigger picture, read [what Copilot Cowork is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-copilot-cowork-explained/).

## Copilot skills vs agents, instructions and workflows

Instructions are always on, skills load on demand, and workflows run fixed steps. An agent is the container that can hold all three. These are layers, not competing features.

| Component | What it is | When it applies |
|---|---|---|
| Agent | A complete assistant with its own instructions, knowledge and tools | Whenever you open or call the agent |
| Instructions | General behavior, tone and defaults | Every conversation |
| Skill | The playbook for one repeatable task | When a request matches the description or you select it |
| Workflow | Fixed steps, conditions and approvals | When the trigger fires, the same way every time |

Copilot Studio's own comparison describes instructions as "General agent behavior and personality", tools as "Actions via external services", and skills as "Reusable task-specific capabilities". Examples:

- **Instructions:** "Answer in plain English, never invent facts." Cowork custom instructions can hold up to 20 KB and apply to every task.
- **Skill:** "When someone uploads a meeting transcript, produce these six sections."
- **Workflow:** route a summary to a team lead for approval before it is saved. For agents on the Customer Conversation harness, Copilot Studio also has Topic skills, which Microsoft describes as "deterministic, authored flows of steps and conditions".

My recommendation: if the outcome must be identical every time and a person must approve it, build a workflow. If the AI needs to read, judge and format, write a skill. Instructions for agents are covered in more depth in [Copilot Studio agent instructions](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-instructions-context-engineering/).

## How do you write a good Copilot skill?

A good skill does one clearly named job and has a description precise enough that Copilot never picks it by mistake. Microsoft's Support page gives the same advice: keep each skill focused on one clear job so it stays predictable.

Practical rules I use:

1. **Name it for the task.** `meeting-notes-summary` beats `note-helper`.
2. **Write the description as a trigger.** Not "use for meetings", but "use when a user uploads a meeting transcript and asks for a summary".
3. **Define the output.** List the sections, or attach a Word or Excel template the skill should follow.
4. **Add guardrails.** "Flag unclear items", "never remove names", "ask for more input if the transcript is too short".
5. **Avoid overlap.** Two skills with similar descriptions force Copilot to guess. Merge them.
6. **Keep it short.** Microsoft recommends keeping `SKILL.md` under 20,000 characters.
7. **Test with real input.** The Cowork FAQ states that Microsoft doesn't validate custom skills created by users.

### What can't skills do?

Scripts inside Copilot Chat skills have no network access at runtime, except during browser use. They can't install packages and can't make authenticated network calls. In tenants with Microsoft Purview Information Barriers, skills aren't supported in Copilot Chat, and end users can't add skills to declarative agents they create in Agent Builder. If your task needs live data from another system, it belongs in an agent with tools, not in a skill alone.

## Which Copilot skill should you build first?

Build a skill for one task you already do every week the same way, such as a status report or a meeting recap. Describe it in Copilot Chat, review the generated name, description and instructions, then run it on three real inputs before you share it. The [agent skill entity page](https://www.m365.fm/entity/agent-skill/) collects related articles on the format.

## Sources

- [Build skills for Microsoft 365 Copilot Chat (Microsoft Learn)](https://learn.microsoft.com/plugins/build-copilot-chat-skills)
- [Create and edit skills with Copilot (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/create-edit-skills-copilot)
- [Add skills to your declarative agent in Agent Builder (Microsoft Learn)](https://learn.microsoft.com/plugins/agent-builder-add-skills)
- [Skills overview, Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/skills-overview)
- [Create a skill, Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agents-experience/skills-create)
- [Customize Copilot Cowork (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-customize)
- [Copilot Cowork common questions (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-faq)
