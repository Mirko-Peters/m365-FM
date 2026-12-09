---
title: "Copilot Outdated Information: Why It Happens and How to Fix It"
summary: "Copilot outdated information comes from stale files users can still open. Fix it by checking citations, hiding or archiving old sites and relaunching small."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [copilot-grounding, rot-data, sharepoint-site-lifecycle, restricted-content-discovery, microsoft-365-archive, copilot-adoption]
video: 7MFLaeAS8zw
video_title: "Tame the Data Goblins: The Secret to Microsoft Copilot Success"
video_date: 2026-10-28
keypoints:
  - "Microsoft 365 Copilot grounds answers in business data the user can already access, so old drafts and expired files can end up in a confident answer."
  - "Where possible, Copilot answers based on business documents include references to their sources, which is the fastest way to find the stale file behind a wrong answer."
  - "Restricted Content Discovery keeps a site out of organization-wide search and Copilot responses without changing permissions."
  - "The SharePoint Advanced Management content management assessment flags sites with no activity in the past 180 days and sites with fewer than two owners."
  - "Inactive site policies can notify owners, set sites to read-only and archive them with Microsoft 365 Archive. They don't delete sites."
  - "Rule of thumb: fix the source library behind the wrong answer first, then test the same prompt again before you widen the rollout."
faq:
  - q: "Does Copilot prefer the newest version of a document?"
    a: "Microsoft doesn't document a rule that Copilot always prefers the newest file. Copilot grounds its answer in content the user can access, so an old copy in another library can still be used. Remove or archive the outdated copies. Until then, name the exact file you mean at the end of your prompt."
  - q: "Will deleting old files immediately stop Copilot from using them?"
    a: "Not always immediately, because search and Copilot have to reflect the change, so allow some time before you test again. For large sites, Microsoft notes that a Restricted Content Discovery change can take more than a week to show in search and Copilot when the site has over 500,000 items. Test with the same prompt after the change has processed."
  - q: "Can users still open a site that is hidden with Restricted Content Discovery?"
    a: "Yes. Restricted Content Discovery doesn't change permissions, so people with access can still open the content directly. It also doesn't affect searches from inside the site or Copilot working on a document the user already has open."
  - q: "Do I need an extra license to use these cleanup tools?"
    a: "Microsoft states that SharePoint Advanced Management is included with a Microsoft Copilot license. Restricted Content Discovery requires a Copilot license, and Microsoft 365 Archive has its own billing prerequisites, so check those before you archive at scale."
  - q: "How do I explain a bad Copilot answer to leadership?"
    a: "Keep it factual: the answer came from an outdated source the user could access, and you are fixing the source, not the AI. Say which libraries you are cleaning, which group gets Copilot next and how you will measure that answers improved."
---

Copilot outdated information almost always comes from your own content, not from the model. Microsoft 365 Copilot grounds answers in files, emails and sites the user can already open. If old drafts, expired contracts or last year's price lists sit next to current files, Copilot can use them. The fix is to find the stale source, hide or retire it, then test again.

The pattern is familiar: a user asks for open contracts with a supplier and gets a polished summary of a deal that ended years ago. One answer like that is enough to hurt trust. This guide shows how to trace a wrong answer to its file, which fix fits which case, and how to relaunch after trust is lost.

## Why does Copilot give outdated information?

Copilot gives outdated information because it reads what the user has access to, and old content is often still accessible and still indexed. Microsoft's transparency note says Copilot "only accesses data that an individual user has existing access to" and grounds content in relevant business data based on those permissions.

[Copilot grounding](https://www.m365.fm/entity/copilot-grounding/) is the step where Copilot pulls input sources, such as data from Microsoft Graph, into the prompt. It improves relevance, but it doesn't judge whether a document is still valid. Three situations cause most stale answers:

- **Duplicates:** "Budget_final_v2" and "Budget_final_v7" in different folders, with no clear current version.
- **Abandoned sites:** project or department sites nobody uses, but everyone can still read.
- **Missing status:** no column or label that says "draft", "expired" or "archived".

Microsoft also notes that AI can produce content that sounds reasonable but is inaccurate, and that Copilot may include information that isn't in its sources. Cleaning content reduces the first problem. Fact-checking covers the second.

## How do you find the source of an outdated Copilot answer?

Open the references in the answer. Microsoft states that, where possible, Copilot responses based on business documents include references to the sources so users can verify them.

Then work through this checklist:

1. **Read the cited file.** Note its location, last modified date and owner.
2. **Search for siblings.** Look for newer versions of the same document in other libraries.
3. **Check the site.** Is it active? Does it have an owner? Who can read it?
4. **Repeat the prompt** with a different test user to see if the same source shows up.

Until the cleanup is done, users can name the exact current file in their prompt. Microsoft's prompting guidance recommends stating the file or source Copilot should use and putting it at the end of the prompt. This steers Copilot toward the right document, but it doesn't make older copies disappear.

If no reference appears, treat the statement as unconfirmed. Microsoft's guidance on validating Copilot output says statements that can't be traced back to a source should be treated as unconfirmed until verified.

## Which fix fits which kind of outdated content?

Pick the smallest fix that removes the stale source from answers. The table maps each situation to a documented tool.

| Situation | Fix | What it changes | Note |
|---|---|---|---|
| Old drafts and duplicates in an active library | Delete or move them, add a status column | Fewer competing versions | Owner decision needed |
| Whole site is stale but sometimes still referenced | [Restricted Content Discovery](https://www.m365.fm/entity/restricted-content-discovery/) | Removes the site from org-wide search and Copilot responses | Permissions stay the same |
| Site nobody uses anymore | Inactive site policy, then Microsoft 365 Archive | Read-only, then archive | Policies don't delete sites |
| Old files in sites that are still active | Inactive files policy (SharePoint Advanced Management) | Archives files by last access date | Preview, PowerShell only |
| Unclear which sites are stale | Content management assessment | Reports inactive and ownerless sites | Takes 2 to 72 hours |

My rule of thumb: hide first, clean second. Restricted Content Discovery buys you time while owners decide what to keep.

## How does SharePoint Advanced Management help with outdated content?

[SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/) gives you the reports and policies to find and retire stale sites, and Microsoft states it is included with a Microsoft Copilot license.

**Content management assessment.** In the SharePoint admin center, select **Advanced Management** and then **Start assessment**. It identifies sites with no activity in the past 180 days and sites without owners or with only one owner. Reports can take between 2 and 72 hours, and Microsoft recommends rerunning the assessment every 30 days.

**Inactive site policies.** These identify sites that aren't active for a set period, based on activity across SharePoint, Teams, Exchange and Viva Engage. If owners don't respond, the policy can keep reporting, set sites to read-only, or archive them after a read-only period with [Microsoft 365 Archive](https://www.m365.fm/entity/microsoft-365-archive/). Site ownership policies can require, for example, at least two owners per site.

**Inactive files policies.** These archive individual SharePoint files by last access date, with a threshold from 6 to 48 months and a default of 24. The feature is in preview and is configured through PowerShell only. Microsoft names general availability by the end of 2026 as a target that may change, so check the current status before you plan with it. Access by AI agents, apps and scripts doesn't update the last access date, and human access can take up to 30 days to show.

For the full cleanup method, see [ROT data in SharePoint: how to find and retire redundant, outdated files](https://www.m365.fm/community/u/mirko-p/blog/rot-data-sharepoint-find-and-retire/).

## How do you hide a stale site from Copilot right now?

Turn on Restricted Content Discovery for the site. In PowerShell:

```powershell
Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true
```

The same setting exists in the SharePoint admin center under **Active sites**, in the site's settings, as **Restrict content from Microsoft Copilot**. Users who already have access can still open the content, and Copilot still works on a document a user has open. For details and limits, read [Restricted Content Discovery: what it hides and what it does not](https://www.m365.fm/community/u/mirko-p/blog/restricted-content-discovery-sharepoint-guide/).

## What should you do if a rollout already lost trust?

Pause the broad rollout, fix the sources behind the worst answers, and relaunch to a small group with clear expectations. That order turns "IT messed up" into "IT took control".

A short recovery plan:

1. **Collect the bad answers.** Ask users to send the prompt and the cited file.
2. **Fix the top sources.** Usually a handful of libraries cause most complaints.
3. **Relaunch small.** Choose a pilot group whose sites you have checked. See [how to choose users and sites for a safe Copilot pilot](https://www.m365.fm/community/u/mirko-p/blog/copilot-pilot-group-users-and-sites/).
4. **Set expectations.** Copilot writes drafts and the user checks the facts and the references.
5. **Retest and share results.** Run the same prompts that failed and show the difference.

My recommendation: train with real, messy files instead of polished demos. Users who see Copilot cite a stale file once learn to check references for good. Pair that with a monthly rerun of the assessment so new stale content doesn't pile up again.

## Sources

- https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-transparency-note
- https://support.microsoft.com/en-us/Microsoft-365-Copilot/validate-copilot-output
- https://support.microsoft.com/topic/77251d6c-e162-479d-b398-9e46cf73da55
- https://learn.microsoft.com/en-us/microsoft-365/copilot/get-ready-copilot-sharepoint-advanced-management
- https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery
- https://learn.microsoft.com/en-us/sharepoint/content-management-assessment
- https://learn.microsoft.com/en-us/sharepoint/site-lifecycle-management
- https://learn.microsoft.com/en-us/microsoft-365/archive/manage-inactive-files?view=o365-worldwide
- https://learn.microsoft.com/en-us/microsoft-365/archive/archive-overview
