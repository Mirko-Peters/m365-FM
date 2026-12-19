---
title: "Microsoft 365 AI Readiness Assessment: Data, Access, Structure"
summary: "A Microsoft 365 AI readiness assessment tests data, access and ownership, not just licenses. Use built-in reports to see what AI will expose before rollout."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [copilot-adoption, copilot-governance, oversharing, data-access-governance-reports, sharepoint-advanced-management]
video: 3zcAOeyL8RM
video_title: "AI in Microsoft 365   Why AI Won't Fix Your Business It Exposes Your Data, Security and Structure"
video_date: 2026-12-02
keypoints:
  - "Microsoft 365 Copilot only surfaces organizational data that the individual user has at least view permissions to."
  - "Copilot follows existing permissions, so broad access becomes broad context in answers rather than a hidden risk."
  - "The Copilot readiness report in the Microsoft 365 admin center checks licenses and update channels, not data quality or access."
  - "Data access governance reports show sites with the broadest access, recent sharing links and content shared with Everyone except external users."
  - "Assigning at least one Microsoft Copilot license gives SharePoint admins the SharePoint Advanced Management features that support the deployment."
  - "Restricted Content Discovery keeps a site out of Copilot and organization-wide search without changing its permissions."
  - "A readiness assessment should end in a decision per content area: go, go with restrictions, or fix first."
faq:
  - q: "Is the Copilot readiness report in the admin center enough as an AI readiness assessment?"
    a: "No. The report shows prerequisite licenses, users on an eligible update channel, assigned licenses and suggested candidates. It tells you whether people can technically use Copilot. It says nothing about overshared sites, stale content or missing owners, which decide whether the answers are trustworthy."
  - q: "Do I need SharePoint Advanced Management for the oversharing checks?"
    a: "Microsoft states that if at least one Microsoft Copilot license is assigned, SharePoint admins get the SharePoint Advanced Management features that support the Copilot deployment. Without them, Microsoft 365 E5 admins can still use the data access governance activity reports, but without snapshot reports or remedial actions and for up to 10,000 sites."
  - q: "How long does an AI readiness assessment take?"
    a: "My rule of thumb: plan two to four weeks for a first pass. The reports themselves are quick, but finding owners for the broadest sites and agreeing which content is authoritative takes conversations, not clicks. Rerun the access checks monthly afterward."
  - q: "Can we start a Copilot pilot before the assessment is finished?"
    a: "Yes, if you limit the scope. Pick pilot users whose main sites you have already checked, and use Restricted Content Discovery on high-risk sites in the meantime. Expand only when the next content area passes the assessment."
  - q: "Who should own the AI readiness assessment?"
    a: "IT can run the reports, but the business has to own the results. Site owners confirm who should have access, content owners decide which documents are current, and a sponsor signs off on the go or no-go per area. Without named owners, findings stay on a slide."
---

A Microsoft 365 AI readiness assessment checks whether your data, access and ownership are good enough for AI answers people can act on. Licenses, update channels and training plans prove deployment intent, not readiness. Because Copilot works from what users can reach, the assessment tests permissions, content quality and structure before rollout.

Most organizations that call themselves "AI-ready" have answered the easy questions: licenses, leadership support, named champions. None of them predicts whether an answer about a customer, a contract or a budget will be right. This guide is the decision framework: what to test, which built-in reports help, and how to reach a go or no-go decision. The linked SharePoint and E3 guides cover cleanup steps.

## What is a Microsoft 365 AI readiness assessment?

It is a structured check of whether your tenant will feed AI tools with accurate, current and appropriately scoped information. It covers four areas: technical prerequisites, access, sensitivity, and structure and ownership. Unlike a license check, it ends with a decision per content area: go, go with restrictions, or fix first.

Microsoft states that Copilot "only surfaces organizational data to which individual users have at least view permissions" and uses the same access controls as other Microsoft 365 services. Copilot doesn't fix permissions, duplicates or missing owners. It inherits them. A file nobody opened in three years was a quiet problem; once Copilot can summarize it, it becomes part of an answer.

Treat AI as a diagnostic layer, not a repair layer, and read the diagnosis before your users do.

## What should a Microsoft 365 AI readiness assessment check?

It checks the four areas above, each with a clear question and a measurable signal. Technical checks are the smallest part.

| Area | Question to answer | Built-in tool | Ready signal | Not-ready signal |
|---|---|---|---|---|
| Technical | Can users run Copilot in their apps? | Copilot readiness report (Microsoft 365 admin center) | Pilot users licensed and on Current or Monthly Enterprise Channel | Users on other update channels |
| Access | Who can reach what? | Data access governance reports (SharePoint admin center) | Broadest sites reviewed and justified | Sites with "Everyone except external users" access nobody can explain |
| Sensitivity | Is confidential content marked? | Sensitivity label applied to files report, sensitivity labels | Critical content labeled | Confidential material sits unlabeled in shared sites |
| Structure and ownership | Is there one current version with a named owner? | Site ownership policy, inactive sites policy, site attestation | Every site in scope has owners and is in use | Ownerless or inactive sites in pilot scope |

Run it in this order:

1. Define the scope: pilot users and the sites and teams they work in.
2. Confirm technical prerequisites.
3. Find the broadest access.
4. Check labels on the most critical content.
5. Confirm owners and current versions.
6. Record a decision per content area.

### How do you check technical readiness?

Open the Microsoft 365 admin center and go to **Reports** > **Usage** > **Microsoft Copilot** > **Copilot**, then the **Readiness** section on the first tab. It shows prerequisite licenses, users on an eligible update channel (Current Channel or Monthly Enterprise Channel), and assigned and available Copilot licenses. Data can have up to 72 hours of latency.

### How do you find overshared content before AI does?

Use the data access governance (DAG) reports in the SharePoint admin center under **Reports** > **Data access governance**. The "Site permissions across your organization" report identifies sites with the broadest access, such as sites with thousands of users, guests or "Everyone except external users" permissions. Activity reports show where users created the most sharing links and where content was shared with all internal users in the last 28 days.

Microsoft suggests running snapshot reports quarterly and activity reports monthly. With at least one Microsoft Copilot license assigned, SharePoint admins get the SharePoint Advanced Management features that support the deployment, including these reports, site access reviews and Restricted Content Discovery. The sensitivity label report additionally requires E5 or G5. On E3, see [Copilot readiness on Microsoft 365 E3](https://www.m365.fm/community/u/mirko-p/blog/copilot-readiness-microsoft-365-e3-what-you-can-do/). For the Purview side, see [Purview oversharing assessment for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/purview-oversharing-assessment-sharepoint-report/).

### How do you check whether content is trustworthy?

Check ownership and activity. AI can't tell a current plan from an official-looking dead draft. SharePoint Advanced Management can set a site ownership policy with a minimum number of owners, detect inactive sites and notify owners, and send site attestation requests that ask owners to confirm necessity, members, permissions and sharing.

Then sample the content. Ask five people in the pilot group for their three most important documents. If they name different versions of the same file, or say "the real one is in my OneDrive", you have a structure problem no prompt training will fix.

## How do you turn findings into a go or no-go decision?

Decide per content area. A tenant is never fully ready, but a department's sites can be.

| Finding | Decision | Typical action |
|---|---|---|
| Owners known, access justified, current versions clear | Go | Include in pilot scope |
| Content is fine, but access is too broad and needs time to fix | Go with restrictions | Turn on Restricted Content Discovery for that site, fix permissions, then lift it |
| No owner, contradictory versions, sensitive content unlabeled | Fix first | Assign owners, archive or delete stale content, apply labels |

Restricted Content Discovery prevents a site's content from appearing in Copilot and organization-wide search while leaving permissions unchanged. Users with access can still open files, and files they recently used can still appear for them. It is a temporary brake, not a fix. For the SharePoint-specific steps, use [A Copilot readiness checklist for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/a-copilot-readiness-checklist-for-sharepoint/).

Write each decision down with a named business owner. "IT said it was fine" doesn't hold when a sales lead acts on an outdated price list.

## How do you know the assessment was right after go-live?

Watch trust, not just usage. Active users show that people tried the tool, not whether they act on the answers or quietly verify every sentence.

Signs the environment is still noisy:

- Users open the cited source for most answers before they act.
- The same question gets different answers depending on who asks, because each person can reach different content.
- Usage holds up for drafting but drops for anything that carries a decision.

In my experience, the dip comes after the first weeks, when people start using AI for work that matters. Track how long a team takes from question to confident decision, compared with before rollout. If retrieval got faster but checking got longer, the bottleneck is your information environment, not the tool. More on this in [Copilot Not Saving Time? Fix the Review Overhead First](https://www.m365.fm/community/u/mirko-p/blog/copilot-not-saving-time-review-overhead/) and [Measure Microsoft 365 Copilot ROI](https://www.m365.fm/community/u/mirko-p/blog/measure-microsoft-365-copilot-roi/).

## Sources

- https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy
- https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/microsoft-365-copilot-readiness
- https://learn.microsoft.com/sharepoint/data-access-governance-reports
- https://learn.microsoft.com/sharepoint/get-ready-copilot-sharepoint-advanced-management
- https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-licensing
- https://learn.microsoft.com/sharepoint/advanced-management
