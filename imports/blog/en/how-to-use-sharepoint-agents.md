---
title: "How to Use SharePoint Agents: Ask, Create, Pick Sources, Share"
summary: "How to use SharePoint agents: ask the site's Copilot, create a custom agent from a library or selected files, pick up to 20 sources and share it in Teams."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [sharepoint-agents, copilot-agent-builder, sharepoint, sharepoint-permissions, agent-365]
video: cVbD91BILww
video_title: "How to Use SharePoint Agents: The New AI Assistant You Already Have"
video_date: 2026-11-28
keypoints:
  - "Every SharePoint site includes Copilot in SharePoint, and if a site owner changes nothing, Copilot is the site's main agent."
  - "Creating or editing an agent in SharePoint needs a Microsoft Copilot license or pay-as-you-go billing, plus edit permissions on the site."
  - "You create a custom agent from a library's command bar (Copilot > Create an agent) or by selecting files or folders and choosing Create an agent."
  - "An agent in SharePoint can use up to 20 source items, such as sites, document libraries, folders, lists and files."
  - "Images, meeting recordings, other videos and OneNote notebooks are not yet supported as agent content."
  - "Since mid-November 2026, new agents are created with Microsoft Copilot Agent Builder, and old .agent files stop responding after March 2027."
faq:
  - q: "Do I need a Copilot license to use a SharePoint agent?"
    a: "Microsoft's FAQ says you can use agents in SharePoint if your organization has set up pay-as-you-go billing, otherwise you need a Microsoft Copilot license. Note that pay-as-you-go applies only to the older .agent files. Agents upgraded to Agent Builder follow Copilot app licensing."
  - q: "Can guests or external users use an agent I shared in Teams?"
    a: "No. Microsoft states that agents refuse to answer if external or guest users are part of the group chat or channel. Use the agent in an internal chat or channel instead."
  - q: "Why doesn't my agent find a file I just added?"
    a: "First check that the file is inside one of the agent's sources and in a supported format such as DOCX, PPTX, XLSX, PDF or ASPX. Then check that the asking user can open it, because answers follow each user's permissions. Images, recordings and OneNote notebooks are not yet supported."
  - q: "What happens to agents I created before November 2026?"
    a: "Existing .agent files keep working in SharePoint, Teams and the Copilot app until the end of March 2027. After that they stop responding. Open each one and select Upgrade to Microsoft 365 agent, or move simple site Q&A to Copilot in SharePoint."
  - q: "Can I rename or delete a SharePoint agent?"
    a: "You change the name and icon on the Overview tab when you edit the agent. To delete an older .agent file, a site member with edit permissions selects the ellipsis next to the file and selects Delete."
---

To use SharePoint agents, open a site and ask Copilot in SharePoint a question about that site's content. A SharePoint agent is a Copilot assistant that answers from the sites, libraries, folders and files you choose as its sources. For a team helper, create a custom agent from a document library with **Copilot > Create an agent**, choose up to 20 sources, write instructions and starter prompts, and share it in Teams. Answers only include content each user can already open.

This guide is for people who work in SharePoint every day and want useful answers, not an admin project. Who may create agents and how admins limit them is covered in [who can create SharePoint agents and what they can reach](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-agents-access-who-can-create-and-reach/).

## What do you need before you use SharePoint agents?

You need a Microsoft Copilot license, or your organization must have set up pay-as-you-go billing for agents in SharePoint. To create or edit an agent, you also need edit permissions on the site (and, for an existing agent, on the agent file).

Microsoft adds one nuance: users with a Microsoft Copilot license can create and use agents in SharePoint at no additional charge. Pay-as-you-go, which admins set up as an Azure resource with a billing policy for a security group, covers only the older .agent files. Agents upgraded to Microsoft Copilot Agent Builder follow Copilot app licensing. If you have no license, ask IT which path your tenant uses before you build anything.

## How do you use the agent that is already on your site?

Visit the site and select the Agent icon in the global header. Every site includes Copilot in SharePoint, and if the site owner changes nothing, Copilot is the main agent for the site.

Ask questions the way you would ask a colleague: "What does our travel policy say about rail travel?" or "Summarize the open decisions in the project folder." Then open the cited documents and check them. A site owner can change the main agent in the gear icon under **Site AI**.

## How do you create a SharePoint agent step by step?

Start from the content, not from a blank page. Microsoft documents two entry points:

1. **Pick your starting point.** From a library or list: open it, select **Copilot** on the command bar, then **Create an agent**. The agent starts with the supported content of that library or list as its scope. From selected files: select files or folders in a library, right-click or select the ellipsis, then **Create an agent**. Microsoft Copilot Agent Builder opens with your selection as the initial scope.
2. **Name the agent.** On the **Overview** tab, enter a name and the purpose.
3. **Check and create.** Review the preview and select **Create**. Then refine sources, instructions and starter prompts as described below.

Since mid-November 2026, creating an agent from SharePoint or OneDrive uses Microsoft Copilot Agent Builder and no longer saves a .agent file in the library. Your agents are listed in the Plugin store. If you know Agent Builder already, the steps in [build your first Copilot agent with Agent Builder](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-first-agent-step-by-step/) will feel familiar.

## How do you choose the right sources for a SharePoint agent?

Pick the smallest set of content that answers the questions you expect. On the **Sources** tab you can add or remove sites, document libraries, folders, pages, lists and files, by site title, URL or **From OneDrive**.

| Source choice | Good for | Watch out for |
|---|---|---|
| One document library | Policy or process questions from one team | Old drafts in the same library get used too |
| Selected files or folders | A project, a product line, an onboarding pack | You must add new files yourself |
| A hub site | Department-wide questions | It automatically includes its associated sites |
| Several sites | Cross-team topics such as sales and support | Users only get answers from sites they can open |

Microsoft's FAQ sets the limits: an agent can include up to 20 source items. Supported formats are DOC, DOCX, PPT, PPTX, XLSX, FLUID, LOOP, PDF, TXT, RTF, ASPX, HTM, HTML, ODT and ODP. Images, meeting recordings, other videos and OneNote notebooks are not yet supported, and you can't use pages from the Site Pages library as a source.

A toggle on the Sources tab lets the agent prioritize your selected sources. Without it, the agent can also draw on its broader knowledge.

My rule of thumb: if you can't describe the sources in one sentence, the agent is too broad. Clean out duplicates and outdated versions first, because the agent answers from whatever it finds. The [Copilot readiness checklist for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/a-copilot-readiness-checklist-for-sharepoint/) helps with that cleanup.

## How do you write instructions and starter prompts?

Use the **Behavior** tab. It holds a welcome message, starter prompts and agent instructions, and the preview next to it lets you test each change.

Write instructions as short rules: who the agent serves, which questions it answers, what tone it uses and what it should say when the sources have no answer. Starter prompts should be the three or four questions people actually ask, taken word for word from your inbox or help desk tickets. Test them in the preview, adjust, then select **Save and close**.

My recommendation: add one instruction that tells the agent to always link the source document. People trust an answer they can check.

## How do you share a SharePoint agent with your team?

The main way to share a SharePoint agent is Teams. Select the Agent icon on the site, select your custom agent, select the ellipsis and choose **Copy link for Teams**. Use **Settings** in the dialog to set who can use the link, paste it into a group chat, meeting chat or channel, and select **Add to this chat/channel**. Then @mention the agent to ask it something.

Three limits matter here:

- Sharing the agent doesn't change permissions on its sources. Recipients need access to both the agent and the content.
- Agents refuse to answer if external or guest users are part of the chat or channel.
- If some members can't see the content behind an answer, the asker previews it with **View response** and decides whether to post it.

Agents upgraded to Agent Builder use agent-level sharing instead of SharePoint file permissions. You share them with people, groups or email addresses, but not with SharePoint groups.

## What changes for older SharePoint agents in 2027?

Existing .agent files keep working in SharePoint, Teams and the Copilot app until the end of March 2027. After that they stop responding. Microsoft also plans to remove the agents icon from SharePoint navigation and the **Main agent** setting in the **Site AI** pane, because Copilot becomes the only main agent on a site. There is no automatic upgrade.

Pick a path per agent: plain site Q&A moves to Copilot in SharePoint, a repeatable task becomes a skill, and a tailored Q&A agent gets **Upgrade to Microsoft 365 agent**. Usage history does not transfer. Admins then govern the upgraded agents through the Copilot app and [Agent 365](https://www.m365.fm/entity/agent-365/).

## Sources

- https://support.microsoft.com/en-us/sharepoint/ai-copilot/get-started-with-sharepoint-agents
- https://support.microsoft.com/office/create-and-edit-an-agent-d16c6ca1-a8e3-4096-af49-67e1cfdddd42
- https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/edit-an-agent-in-sharepoint
- https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/share-an-agent-from-sharepoint-in-teams
- https://support.microsoft.com/en-us/office/manage-agents-in-sharepoint-bcab837a-835c-4a1a-8ad4-d53a353c369f
- https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/frequently-asked-questions-about-copilot-in-sharepoint
- https://learn.microsoft.com/en-us/sharepoint/manage-access-agents-in-sharepoint
- https://learn.microsoft.com/en-us/sharepoint/upgrade-sharepoint-agents
