---
title: "How to Build a Copilot Agent for Project Status Reports"
summary: "Copilot agent for project status reports: answer from a SharePoint tracker list and Teams channels, Planner via reports or a plugin. Setup, limits, licenses."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [declarative-agent, copilot-agent-builder, microsoft-planner, sharepoint, teams-channels, microsoft-graph-permissions, copilot-extensibility]
video: K6TsHy0-6oo
video_title: "Stop Manual Reporting: Build a Copilot AI Agent for M365"
video_date: 2026-10-28
keypoints:
  - "A project status agent is a declarative agent scoped to one project's SharePoint tracker list and Teams channels."
  - "Agent Builder accepts one SharePoint list per agent and reads up to 20,000 items or 50 MB of raw text; larger lists are truncated."
  - "Scoping comes from selecting specific sites, lists and chats. Only use specified sources just prioritizes them over general AI knowledge."
  - "Planner isn't a knowledge source. Use Planner Agent status reports separately, or an API plugin on Microsoft Graph."
  - "SharePoint retrieval needs an active Microsoft 365 Copilot license per user. Teams messages as knowledge need a Copilot license too; metered usage does not cover them."
  - "Automate collecting and drafting. Keep risk interpretation, emphasis and the final review with a person."
faq:
  - q: "Is there a built-in Copilot status report agent?"
    a: "Yes, several. Planner Agent creates status reports for a shared plan, Channel Agent in Teams (public preview) creates them from channel messages and meeting summaries, and Microsoft Learn offers a Status Update Agent template for personal updates. None of them combines a SharePoint tracker list, Teams and Planner in one answer."
  - q: "Can a Copilot agent send the weekly status report automatically?"
    a: "A declarative agent only answers when someone asks it. Channel Agent in Teams can post recurring status reports in its channel, configured under Status Report Details. Planner Agent reports are generated from the Reports tab. A person should still review the draft before it goes to stakeholders."
  - q: "Do people I share the status agent with see data they can't open themselves?"
    a: "No for SharePoint knowledge. Microsoft Learn says the agent respects existing SharePoint permissions and sensitivity labels. Files you upload into the agent are different: anyone with access to the agent can use what is in them, so don't embed confidential project files."
  - q: "Why does my status agent ignore the milestones list on the project site?"
    a: "Adding a SharePoint site in Agent Builder does not include the lists on that site. Add the list separately with Browse and Recent lists. Also check that Restricted SharePoint Search isn't turned on, because it blocks SharePoint as a knowledge source."
---

A Copilot agent for project status reports is a declarative agent in Microsoft 365 Copilot that answers "Where are we on Project Apollo?" from that project's SharePoint tracker list and Teams channels. Planner tasks come in separately, through Planner Agent status reports or an API plugin on Microsoft Graph. You scope each source to one project, write the report format into the instructions, and keep a person reviewing the result.

This guide covers the project status use case only. For the general build steps, see [Copilot Agent Builder: your first agent step by step](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-first-agent-step-by-step/).

## Should you build your own agent or use a ready-made one?

Use a ready-made option if one source answers the question. Build your own agent when the answer needs the tracker list and the Teams discussion together.

| Option | Data it uses | Good for |
|---|---|---|
| Planner Agent status reports | One shared Planner plan | Task progress, risks and blockers per plan |
| Channel Agent status report in Teams (preview) | Channel messages and meeting summaries of its channel | Recurring team updates posted in the channel |
| Status Update Agent template | Your email, Teams chats, files and meetings | Personal status emails and weekly recaps |
| Your own declarative agent | Chosen SharePoint list, files and Teams links | One project answer across list and channels |

## Which project data can a Copilot status agent read?

SharePoint and Teams can be added directly as knowledge. Planner cannot: the Agent Builder knowledge page doesn't list it.

| Source | How the agent reads it | Documented limit |
|---|---|---|
| SharePoint tracker list (milestones, approvals, risks) | Knowledge: SharePoint list | One list per agent in Agent Builder, 20,000 items or 50 MB of raw text |
| Project documents | Knowledge: SharePoint files, folders or sites | 100 files in Agent Builder |
| Teams channel discussions | Knowledge: Teams | Agent Builder: five chats and five meetings. Manifest: up to 5 `urls` to channels, meeting, group or 1:1 chats |
| Planner tasks | Not a knowledge source | Graph call needs `Tasks.Read` (delegated) |

The two Teams limits come from different pages and are counted differently. Agent Builder counts chats and meetings separately. The manifest allows five links in total.

My rule of thumb: put the facts a stakeholder asks about (milestone dates, approval status, RAG status) in the SharePoint list. Teams threads give context, not reliable numbers.

## How do you scope the agent to one project?

Scoping comes from selecting that project's specific list, files and chats. The **Only use specified sources** toggle doesn't limit the search. It only makes the agent prioritize your sources over general AI knowledge.

In Agent Builder, choose **New agent**, then **Skip**, and use the **Knowledge** section on the **Configure** tab:

1. **SharePoint list:** select **Browse**, then **Recent lists**, and pick the tracker list. Adding the project site does not include its lists.
2. **Documents:** use **Enter URL** with the path to the project library or folder.
3. **Teams:** in the knowledge search, open the **Chats** tab and add the project channels and group chats (up to five, team channels included), then add meetings on the **Meetings** tab (up to five).
4. Turn on **Only use specified sources** so your sources win over general knowledge.

With the Microsoft 365 Agents Toolkit, the same scoping lives in the manifest (schema 1.9, same in 1.8). `OneDriveAndSharePoint` takes `items_by_url` or `items_by_sharepoint_ids`. If you omit both, the agent can search all SharePoint and OneDrive content in the organization. `TeamsMessages` takes up to five `urls`; without them it searches all of the user's channels and chats. The site URL below scopes documents on that site, not its lists:

```json
"capabilities": [
  { "name": "OneDriveAndSharePoint",
    "items_by_url": [ { "url": "https://contoso.sharepoint.com/sites/ProjectApollo" } ] },
  { "name": "TeamsMessages",
    "urls": [ { "url": "<link to the Apollo general channel>" } ] }
]
```

## How do you get Planner tasks into the status answer?

There are two documented routes, and neither puts Planner into the agent's knowledge.

**Route 1: Planner Agent status reports.** In a shared Basic or Premium plan with Planner Agent turned on, open the plan in Teams, select the **Reports** tab and then **Get Started**. Pick a period (last week up to last quarter), sections such as Risks and Blockers, and a length. The plan must be shared with a Microsoft 365 group and have at least 10 tasks. The report opens as a Loop canvas. Microsoft doesn't document these Loop reports as knowledge for an agent, so treat them as a separate input. More in [Microsoft Planner updates 2026](https://www.m365.fm/community/u/mirko-p/blog/microsoft-planner-updates-2026-timeline-capacity-and-planner-agent/).

**Route 2: an API plugin.** Describe the Graph call `GET /planner/plans/{plan-id}/tasks` in an OpenAPI document and add it as an action. The least privileged delegated permission is `Tasks.Read`. Copilot asks the user before sending data to a plugin the first time. After that, read-only calls run without confirmation by default, and developers can override that default.

My recommendation: start with Route 1 and have the project manager copy the key Planner figures into the tracker list after each report. Build Route 2 only when stakeholders need live task data.

## What should the agent instructions say?

The instructions define the report, not just the tone. They can be up to 8,000 characters. A block you can paste and adapt:

```text
You answer status questions about Project Apollo only.
Always use these sections: Summary, Milestones, Open approvals,
Risks and blockers, Next two weeks.
Take dates, owners and statuses only from the Apollo Tracker list.
Use Teams messages only as context and link the message you used.
If a value is missing in the list, write "not recorded". Never estimate.
Name the Modified date of the newest list item you used.
Keep the summary under 60 words, in plain language.
If asked about another project, say you only cover Apollo.
```

A typical answer then looks like this:

```text
Summary: Apollo is on track except the design sign-off, which slipped one week.
Milestones: Design sign-off, due 12 Dec (was 5 Dec), status Amber.
            Beta release, due 15 Jan, status Green.
Open approvals: Budget confirmation, owner PMO, due date not recorded.
Risks and blockers: Resource change for next sprint (Teams, Dev channel).
Next two weeks: Design sign-off, test plan review.
Data as of: list item modified 3 Dec.
```

To test it, ask about a field you left empty on purpose. The answer should say "not recorded".

Microsoft's guidance on project updates draws the same line: automate collecting updates, compiling metrics and the first draft with human review, and keep risk interpretation, emphasis and the final review with a person.

## What licenses does a project status agent need?

Microsoft lists SharePoint knowledge as "license or metered usage", but the same page says SharePoint retrieval needs an active Microsoft 365 Copilot license for the signed-in user. Unlicensed requests fail with "Sorry, I wasn't able to respond." Teams messages as knowledge are license only; pay-as-you-go usage does not cover them. Generating Planner Agent reports needs a Copilot license too, while unlicensed users can view and edit existing reports.

Before you share the agent, check that each steering committee member has a Copilot license.

## Why does the status agent give incomplete answers?

Most gaps come from scope and limits.

| Symptom | Likely cause |
|---|---|
| Milestones missing | The site was added but not the list, or the list is above 20,000 items or 50 MB |
| No SharePoint answers at all | Restricted SharePoint Search is on, or the user has no Copilot license |
| Old project data in the answer | No specific list or folder selected (manifest without `items_by_url`), or the project site holds archived pages and files |
| Channel decisions missing | The channel isn't one of the selected Teams links |
| Planner numbers outdated | Nobody copied the latest Planner report figures into the list |

## Related

- [Declarative agents](https://www.m365.fm/entity/declarative-agent/)
- [Microsoft Planner](https://www.m365.fm/entity/microsoft-planner/)

## Sources

- [Add knowledge sources in Agent Builder (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-add-knowledge)
- [Knowledge sources for declarative agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/knowledge-sources)
- [Declarative agent manifest schema 1.9 (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-manifest-1.9)
- [MCP and API plugins for Microsoft 365 Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-api-plugins)
- [List tasks in a plan, Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/plannerplan-list-tasks?view=graph-rest-1.0)
- [Generate automatic status reports with Planner Agent (Microsoft Support)](https://support.microsoft.com/en-us/Planner/copilot/generate-automatic-status-reports-with-planner-agent)
- [Channel Agent status reports in Teams (Microsoft Support)](https://support.microsoft.com/en-us/topic/e3a57145-d5c0-49d2-894f-ab2f298e5362)
- [Status Update Agent template (Microsoft Learn)](https://learn.microsoft.com/en-au/plugins/agent-template-status-update-agent)
- [Decide which parts of your team's project update to automate with a Copilot agent (Microsoft Support)](https://support.microsoft.com/en-us/topic/42e4e155-0a29-4573-b0bf-74906a94ac35)
