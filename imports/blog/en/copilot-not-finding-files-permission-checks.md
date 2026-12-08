---
title: "Copilot Not Finding Files? Permission Checks in the Right Order"
summary: "Copilot not finding files usually means the user lacks access, the site is hidden from search or discovery, or a label blocks use. Check them in this order."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [copilot-grounding, sharepoint-permissions, restricted-content-discovery, microsoft-search, permission-drift, data-access-governance-reports]
video: 189l84VzEuQ
video_title: "Don't Let Broken Permissions Ruin Your Microsoft Copilot"
video_date: 2026-10-28
keypoints:
  - "Microsoft 365 Copilot only surfaces organizational data to which the individual user has at least view permission, so a missing file is first a permission question."
  - "Restricted Content Discovery hides a site from organization-wide search and Copilot without changing permissions, and changes can take time to propagate."
  - "Restricted SharePoint Search limits Copilot to an allow list of up to 100 sites. It is retiring, and new enablement is blocked from July 31, 2026."
  - "Search results aren't available for an item when a SharePoint group with more than 2,000 users defines its permissions."
  - "A site or library set to not appear in search results also keeps its content out of the answers that rely on search."
  - "Stale group memberships are a common reason why the people doing the work cannot see files that former members still can."
faq:
  - q: "Can I give Copilot access to a file without giving the user access?"
    a: "No. Copilot works with the identity of the signed-in user and has no separate access of its own. Microsoft states that Copilot only surfaces data to which the individual user has at least view permission. If the answer should include the file, the user needs access to it."
  - q: "Why does Copilot find a file for my colleague but not for me?"
    a: "Copilot answers are scoped to each user's permissions, so two people asking the same question can get different sources. Compare the access list of the file in the Share dialog. Usually the colleague is in a group or has a sharing link that you do not have."
  - q: "Does Restricted Content Discovery stop me from opening a file?"
    a: "No. Microsoft says Restricted Content Discovery doesn't change existing permissions, and users with access can still open the content directly. It also doesn't affect experiences on content already in use, such as summarizing an open document. It only removes the site from organization-wide search and Copilot discovery."
  - q: "How long after a permission fix will Copilot see the file?"
    a: "Microsoft does not give one fixed time for permission changes. Search content is crawled on a schedule, and Restricted Content Discovery changes can take more than a week on sites with over 500,000 items. Test again after a day before you change more settings."
  - q: "Should I loosen permissions so Copilot gives fuller answers?"
    a: "Only where the people asking actually need the content for their work. Granting broad access just to improve answers creates oversharing, which Copilot then makes easy to find. Fix group membership for the right people instead of opening a site to everyone."
---

Copilot not finding files that you know exist is almost always an access problem, not an AI problem. Microsoft 365 Copilot only uses content the signed-in user can open, so first check the user's permissions on the file. Then check whether the site is hidden from search or Copilot discovery, and whether a sensitivity label restricts its use.

The symptom looks like a weak model: a summary that covers two teams out of five. Usually the missing files sit behind group memberships nobody updated after a reorganization. The sections below follow the order in which to check them.

## Why is Copilot not finding files that exist?

Copilot is grounded in Microsoft Graph and respects the user's permissions, so it cannot use a file the user cannot open. Microsoft's privacy documentation states that [Copilot](https://www.m365.fm/entity/copilot/) "only surfaces organizational data to which individual users have at least view permissions", and that the Semantic Index only accesses content the current user is authorized to access.

That leaves four groups of causes. Check them in this order:

1. **No access.** The user is not in the group, the sharing link was sent to someone else, or the access belonged to a former project team.
2. **Hidden from discovery.** An admin turned on Restricted Content Discovery or Restricted SharePoint Search for the site.
3. **Not in the search index.** The site or library is excluded from search, or a large SharePoint group blocks search results.
4. **Label restrictions.** Encrypted content where the user's usage rights don't allow Copilot to use it.

## Which cause fits your symptom?

The symptom usually points to one group of causes.

| Symptom | Most likely cause | First check |
|---|---|---|
| User can't open the file at all | No permission | Share dialog of the file |
| User can open the file, but Copilot never cites it | Restricted Content Discovery or Restricted SharePoint Search | Site settings and allow list in the SharePoint admin center |
| Nobody finds the file in search or Copilot | Site or library excluded from search | Search and offline availability, library advanced settings |
| Only users in one large group miss it | SharePoint group with over 2,000 users | Group size on the site |
| File is found, but Copilot can't summarize it | Sensitivity label usage rights | Label on the file, see the label checklist |
| Colleague gets the file, you don't | Different group membership or link | Compare both users in the access list |

My rule of thumb: if the user can open the file in the browser, stop looking at permissions and look at discovery and search settings.

## How do you check if a user has access to a file?

Open the file's Share dialog in SharePoint or OneDrive and read the access list. Microsoft's support article says to select the file, select **Share**, and review the people, groups and links in the list, with the permission each one grants. You can search for a person or filter by **People** or **Permission**.

If the user isn't in the list, that is your answer. For a wider view, the **Site permissions for users** report on the **Data access governance** page of the SharePoint admin center lists all sites a given user can access, directly or through groups. It is part of SharePoint Advanced Management, captures data from up to 48 hours before generation, and can run again every 30 days.

## How do broken permissions create blind spots in Copilot?

Broken permissions are access settings that no longer match who does the work, because roles changed but group memberships did not. This is [permission drift](https://www.m365.fm/entity/permission-drift/): access grows for the wrong people and is missing for the right ones.

The effect on Copilot is asymmetric. A former project member still sees the files, while the new team lead gets an incomplete summary and assumes Copilot is weak. My recommendation: fix membership, not files. Give access through Microsoft Entra security groups or Microsoft 365 groups that follow roles, and avoid one-off direct permissions on individual files.

To keep this from coming back, use site attestation policies in **SharePoint admin center > Policies > Site lifecycle management**. They ask site owners or admins to confirm that ownership, membership, permissions and sharing settings are still right.

## Is the site hidden from Copilot by an admin setting?

Check this when the user can open the file but Copilot never uses it. Two admin features remove content from Copilot without touching permissions.

**Restricted Content Discovery** limits discovery of a site's content in organization-wide search and Copilot responses. Microsoft says it doesn't change existing permissions and users can still open the content directly. Check it under **Sites > Active sites**, select the site, open the **Settings** tab and look at **Restrict content from Microsoft Copilot**, or run `Get-SPOSite -Identity <site-url> | Select RestrictContentOrgWideSearch`. Changes take time to process, depending on the number of items and how many sites are updated at once. On sites with more than 500,000 items, an update can take more than a week. More detail is in [Restricted Content Discovery: what it hides and what it does not](https://www.m365.fm/community/u/mirko-p/blog/restricted-content-discovery-sharepoint-guide/).

**Restricted SharePoint Search** keeps an allow list of up to 100 sites for organization-wide search and Copilot. Users still see files shared with them directly and files they viewed, edited or created. Microsoft is retiring it and blocks new enablement from July 31, 2026. If your tenant still runs it, a site that is not on the list explains a lot of missing answers.

## Is the file excluded from search?

Content excluded from search is missing from search results, and in practice also from the Copilot answers that rely on search. Microsoft's troubleshooting page lists two settings: **Allow this site to appear in Search results** under **Site settings > Search and offline availability**, and **Allow items from this document library to appear in search results** in the library's advanced settings. Both must be set to **Yes**.

A less obvious cause: search results aren't available for an item when a SharePoint group with more than 2,000 users defines its permissions. Microsoft's fix is to keep the group under 2,000 users and add a security group to the SharePoint group instead of individual users. The search troubleshooting page also lists draft items as a check and links to a separate article, "Draft items are not crawled in SharePoint". My conclusion from that: a file that is still a draft is not in the search index, so expect it to be missing from search-based Copilot answers too. For the full search checklist, see [New SharePoint files missing from search](https://www.m365.fm/community/u/mirko-p/blog/new-sharepoint-files-missing-from-search-check-before-reindex/).

## Can a sensitivity label stop Copilot from using a file?

Yes. When content is encrypted by Microsoft Purview Information Protection, Copilot honors the usage rights granted to the user. A user may see that a file exists, but Copilot can't use its content. Microsoft also notes that encryption can exclude programmatic access for agents. The step-by-step checks are in [Sensitivity labels blocking Copilot from using content](https://www.m365.fm/community/u/mirko-p/blog/purview-sensitivity-labels-blocking-copilot-grounding-troubleshooting/).

## Should you open up access to get better answers?

No, not as a shortcut. Copilot makes existing access easy to find, so every broad permission adds oversharing risk. Put the people who need the content into the right group instead. The other side of this problem is in [What can Microsoft 365 Copilot actually see in SharePoint?](https://www.m365.fm/community/u/mirko-p/blog/what-can-copilot-access-in-sharepoint/).

My recommendation: run the **Site permissions for users** report for a few pilot users, compare it with the sites their role needs, and fix group membership before you change any search or discovery settings.

## Sources

- [Data, privacy, and security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [SharePoint and Copilot best practices](https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices)
- [Restricted Content Discovery](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery)
- [Restricted SharePoint Search](https://learn.microsoft.com/en-us/sharepoint/restricted-sharepoint-search)
- [Site permissions for users report](https://learn.microsoft.com/en-us/sharepoint/data-access-governance-site-permissions-users-report)
- [Site attestation policies](https://learn.microsoft.com/en-us/sharepoint/request-site-attestations)
- [Search results missing in SharePoint Online](https://learn.microsoft.com/en-us/sharepoint/troubleshoot/search/search-results-missing)
- [Items missing from search results](https://learn.microsoft.com/en-us/sharepoint/troubleshoot/search/items-missing-from-search-results)
- [See who a file is shared with in OneDrive or SharePoint](https://support.microsoft.com/en-us/sharepoint/sharepoint-sharing-and-permissions/see-who-a-file-is-shared-with-in-onedrive-or-sharepoint)
