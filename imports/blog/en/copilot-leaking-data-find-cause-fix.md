---
title: "Copilot Leaking Data? Find the Cause and Fix It in 5 Steps"
summary: "Copilot leaking data usually means a permission problem: the user could already open the file. Trace it in the audit log, close the access, add guardrails."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot, oversharing, microsoft-purview-audit, restricted-content-discovery, dlp, sensitivity-labels]
video: jlS1kqjfI8A
video_title: "Is Microsoft 365 Copilot Leaking Your Data? How to Fix It"
video_date: 2026-10-28
keypoints:
  - "Microsoft states that Copilot only surfaces organizational data to which the individual user has at least view permissions."
  - "When Copilot shows a user a confidential file, the user almost always already had access, usually through a broad group or sharing link."
  - "Every Copilot interaction is logged as a CopilotInteraction audit record, and its AccessedResources property lists the files and emails Copilot used."
  - "Restricted Content Discovery hides a site from Copilot and org-wide search while you review it, but it does not change permissions."
  - "A DLP policy on the Microsoft Copilot location can stop Copilot from using the content of labeled files in its responses."
  - "Custom agents and apps are the exception: Copilot Studio event triggers run with the maker's credentials, so review them separately."
faq:
  - q: "Does Microsoft 365 Copilot use its own Graph application permissions to read my tenant?"
    a: "Not for user prompts. Microsoft documents that Copilot presents only data each individual can access, using the same access controls as other Microsoft 365 services, and that the semantic index honors the user's identity. Broader access typically comes from apps and agents your organization builds or consents to, which is why reviewing enterprise app permissions in Entra ID belongs in the investigation."
  - q: "How long does Restricted Content Discovery take to hide a site from Copilot?"
    a: "It depends on the number of items in the site and how many sites are being updated at the same time. Microsoft notes that for sites with more than 500,000 items an update could take more than a week. Fix permissions in parallel instead of waiting for it."
  - q: "Will a DLP policy for Copilot remove the file from the answer's citations?"
    a: "No. With the sensitivity label condition, identified items can still appear in the citations, but Copilot doesn't access or use their content in the response. Policy updates can take up to four hours to reach the Copilot experiences."
  - q: "Do I need an extra license to see Copilot activity in the audit log?"
    a: "No. Microsoft logs Copilot interactions as part of Audit (Standard). If auditing is turned on in your organization, there is nothing extra to configure for Copilot and Microsoft AI applications."
  - q: "Should I turn Copilot off for the user who saw the file?"
    a: "That treats the symptom. The same user can still open the file in SharePoint or search for it. Remove the access that made the file visible, then decide whether the user's Copilot license is a separate question."
---

Copilot leaking data almost always means a permission problem, not a Copilot bug. Microsoft states that Copilot only surfaces organizational data the user can already open with at least view rights. When Copilot shows a confidential file, the user almost always had access before. You fix it by tracing the file, closing that access and adding guardrails.

That is good news, because the cause can be found. It is also uncomfortable news, because the leak existed before Copilot arrived. Copilot only made it easy to find. This guide is the incident checklist I use when someone reports "Copilot showed me something I shouldn't see":

1. **Find the file:** read the CopilotInteraction audit record.
2. **Find the access path:** check how the user got permission to that file.
3. **Contain:** hide the site from Copilot with Restricted Content Discovery.
4. **Fix for good:** remove the broad access, then add sensitivity labels and a DLP policy for Copilot.
5. **Check agents and apps:** review custom agents and Entra app permissions separately.

For the background on why this happens more often after rollout, read [what Copilot can actually see in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/what-can-copilot-access-in-sharepoint/).

## Is Microsoft 365 Copilot leaking data, or is it a permission problem?

In nearly every case it is a permission problem. Microsoft documents that Copilot uses the same access controls as other Microsoft 365 services and that the semantic index only grounds on content the current user is authorized to access.

A common claim, also heard in the video, is that Copilot runs with its own broad Graph application permissions. For Microsoft 365 Copilot answering a user's prompt, Microsoft says the opposite: access follows the user's identity. Encrypted content also follows the usage rights in its sensitivity label. The real exceptions are things your own admins built or approved, such as custom apps or agents.

| What you see | Most likely cause | First fix |
|---|---|---|
| Copilot cites a file from a site the user never visits | User is in a broad group, or the site is shared with "Everyone except external users" | Remove the broad grant, run a site access review |
| Copilot quotes a file shared by link | A "People in your organization" link exists on the file | Remove or replace the link with specific people |
| A custom agent returns data its users can't open | Agent uses maker or app credentials | Review the agent's connections and Entra app permissions |
| A labeled file's content appears in answers | No DLP policy for the Copilot location, or the label doesn't encrypt | Add a DLP policy on the label |
| The user can't open the file but Copilot finds it | Rare: check for encryption gaps and agent credentials | Open a Microsoft support case with the audit record |

## How do you find which file Copilot used?

Start with the audit record. Microsoft logs every Copilot interaction under the operation and record type **CopilotInteraction**, and the **AccessedResources** property lists the files, documents and emails Copilot accessed for that prompt.

1. In the Microsoft Purview portal, open **Audit** and search for the user and time window.
2. Filter **Activities – operation names** on CopilotInteraction.
3. Export the results and read AccessedResources. Each entry can carry a **SensitivityLabelId**, which tells you whether labeled content was involved.

Microsoft's audit article doesn't document a portal filter on AccessedResources or SensitivityLabelId, so plan to filter the exported file. Copilot auditing is part of Audit (Standard), with no extra configuration if auditing is on.

## How do you find why the user had access?

Open the file's site and check where the user's permission comes from. Three causes cover most incidents: a site or library shared with **Everyone except external users**, an organization-wide sharing link, or membership in a large group nobody reviewed.

The [Data access governance](https://www.m365.fm/entity/data-access-governance-reports/) reports in the SharePoint admin center (**Reports > Data access governance**) show this at tenant scale. The **Sharing links** report lists sites with recent Anyone, People in the organization and Specific people links. A separate report tracks content shared with Everyone except external users. The **Site permissions across your organization** snapshot gives the baseline. These reports belong to SharePoint Advanced Management. With Microsoft 365 E5 alone you get the activity reports only, capped at 10,000 sites.

My rule of thumb: if one leaked file came from a site, assume the whole site is overshared until the report proves otherwise.

## How do you stop Copilot from surfacing the content right now?

Turn on Restricted Content Discovery for the affected site while you clean up. It limits discovery of that site's content in Copilot responses and org-wide search, and removes AI entry points on the site.

Use the SharePoint admin center (**Sites > Active sites**, select the site, open **Settings** and turn on **Restrict content from Microsoft Copilot**) or PowerShell:

```powershell
Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true
```

Two limits matter. It doesn't change permissions, so users who have access can still open the files directly. And it takes time: for sites with more than 500,000 items, Microsoft says an update can take more than a week. I treat it as a containment step, as described in [Restricted Content Discovery: what it hides and what it does not](https://www.m365.fm/community/u/mirko-p/blog/restricted-content-discovery-sharepoint-guide/).

## How do you fix it for good?

Remove the access that should never have existed, then add guardrails for content that must stay broadly accessible but out of AI answers.

- **Permissions:** remove Everyone except external users grants and organization-wide links, and use **Site access review** so site owners confirm who still needs access.
- **Sensitivity labels:** label confidential content. Copilot honors the usage rights of encrypted content.
- **DLP for Copilot:** create a policy with the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location and the **Content contains > Sensitivity labels** condition. Copilot then doesn't use the content of those items, though they can still appear as citations. The location is only available in the **Custom** template, disables all other locations in that policy, and changes can take up to four hours.

The full control set is in [Microsoft Copilot privacy controls](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/).

## What about custom agents and app permissions?

This is where the "Copilot has more access than the user" story can be true. Microsoft warns that Copilot Studio event triggers can only use the agent maker's credentials, so users of a published agent might reach data and systems through it.

Review these separately. In the Microsoft Entra admin center, go to **Entra ID > Enterprise apps > All applications**, open the app, select **Permissions** and check the **Admin consent** tab for organization-wide grants. You need at least the Cloud Application Administrator role. Revoking a permission doesn't stop users from consenting again, so also check your user consent settings.

My recommendation: close every incident with three notes. Which file, which access path, and which control now prevents a repeat. That record is what auditors ask for later.

## Sources

- https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- https://learn.microsoft.com/en-us/purview/audit-copilot
- https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports
- https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery
- https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about
- https://learn.microsoft.com/microsoft-copilot-studio/authoring-triggers-about
- https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions
