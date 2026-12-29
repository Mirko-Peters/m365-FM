---
title: "Power BI Share Report vs App: Which Sharing Option to Use"
summary: "Power BI share report vs app: share one report with a few named people, use an app for any larger audience, and keep workspace access for the team."
status: approved
publish: true
author: mirko-p
date: 2026-12-27
render: v2
topics: [power-bi, power-bi-org-apps, power-bi-workspace-app, power-bi-service, row-level-security, data-governance]
video: B_KBwcpbkCc
video_title: "Power BI Governance: Why Manual Sharing Is Killing Your Data"
video_date: 2026-12-25
keypoints:
  - "Microsoft recommends app permissions first, workspace roles second and per-item sharing last for people who only read Power BI reports."
  - "A Power BI sharing link includes Reshare permission by default, so recipients can pass the report on unless you clear that option."
  - "Sharing a report also grants read access to its semantic model, and only row-level or object-level security limits what recipients can reach there."
  - "Org apps are generally available and coexist with workspace apps. Existing workspace apps are not migrated automatically."
  - "Workspace app users see changes after you publish an update. Org app users see saved changes immediately."
  - "Fabric administrators can list every report shared with the whole organization through links by calling one Power BI admin API."
faq:
  - q: "Can free users open a shared report or a workspace app?"
    a: "Yes, if the content is in a Premium P SKU or a Fabric capacity of F64 or larger. On smaller F SKUs and in Pro workspaces, viewers need a Power BI Pro or Premium Per User license. For a shared report, the semantic model must be in such a capacity too."
  - q: "How many sharing links can a Power BI report have?"
    a: "Each report can have up to 1,000 sharing links. If you reach that limit, Microsoft's advice is to remove links for Specific people and grant those users direct access. In my view, a report anywhere near that number belongs in an app."
  - q: "What happens to shared reports when the owner leaves the company?"
    a: "If the report was shared from a personal workspace and IT disables the owner's account, all recipients immediately lose access. Move important reports to a standard workspace before the person leaves."
  - q: "Do deployment pipelines update a Power BI app automatically?"
    a: "Not for workspace apps. Deploying content to the production stage doesn't update app content or settings, so you update the app manually in that stage. Permissions and semantic model role assignments aren't copied between stages either."
  - q: "Can I put a dashboard in an org app?"
    a: "No. Dashboards and scorecards can't be included in org apps. Use a workspace app if your audience needs dashboards, or rebuild the content as a report."
---

Power BI share report vs app comes down to audience: share a report directly when a few named people need one item, and publish an app when a team, department or whole company needs maintained content. Give workspace access only to people who build or review that content. For readers, Microsoft recommends apps first, then workspace roles, then per-item sharing.

Direct sharing isn't wrong. It becomes a problem when it turns into the default, because nobody can then say who has access to what. App details are as of December 2026.

## Should you share a Power BI report or publish an app?

Share the report if you can name every recipient and they need nothing else. Publish an app if the audience changes over time, needs several reports, or shouldn't see edits in progress.

| Criterion | Share a report | Publish a workspace app |
|---|---|---|
| Content | One report or dashboard | Selected content from one workspace |
| Audience | A few named people | A department, a job role or the company |
| Access control | Item by item, through links or direct access | Up to 25 audiences, ideally filled with security groups |
| Row-level security | Enforced unless the user has Write permission on the semantic model | Same rule: an app doesn't change it |

My rule of thumb:

1. **Does the person edit or review content?** Assign a workspace role.
2. **Do they only read, and is it one report for a handful of people?** Share it with **Specific people**.
3. **Is it for a larger group?** Publish an app and add security groups.
4. **Are you sharing the same report for the third time?** Stop and publish an app.

Licensing rarely decides this. Readers need Pro or Premium Per User either way, unless the content sits in a Premium P SKU or a Fabric F64 or larger capacity.

## What other ways to share Power BI reports are there?

Besides sharing a single report, you can assign a workspace role or publish one of two app types.

| Option | What people get | Best for | Main risk |
|---|---|---|---|
| Workspace **Viewer** role | Everything in the workspace | Reviewers who check content before release | Viewers see all items, including drafts |
| Workspace app | Selected content per audience | Finished content for a large group | Only one app per workspace |
| Org app | Selected content per audience | Several apps from one workspace | Saved changes are visible at once |

Guests need [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/) B2B access and an enabled tenant setting. **Publish to web** makes a report public without sign-in, so never use it for internal data.

## What access does sharing a Power BI report give away?

A shared report gives away more than the page on screen:

- **Reshare is on by default.** Links for **People in your organization** and **Specific people** let recipients share the report onward unless you clear the option.
- **The semantic model comes along.** Recipients get read access to the underlying model, and that access isn't limited to the visuals they see. Hiding a page or column is not a security measure.
- **The widest link is the default.** Unless an admin restricts it, the preselected type is **People in your organization**, which works for any internal user who has the link.

Row-level security (RLS) still applies to people who only have Read, or Read plus Build, on the [semantic model](https://www.m365.fm/entity/semantic-model/). It doesn't apply to anyone with Write permission. An app is therefore no replacement for RLS: audiences decide which items people see, RLS decides which rows. My guide to [what row-level security protects](https://www.m365.fm/community/u/mirko-p/blog/power-bi-row-level-security-what-it-protects/) covers the gaps.

## Power BI workspace app vs org app: which should you publish?

Org apps are generally available and coexist with workspace apps without replacing or migrating them.

| Question | Workspace app | Org app |
|---|---|---|
| Apps per workspace | One | Several |
| Audiences per app | Up to 25 | Up to 25, in newly created org apps only |
| When do users see changes? | After you publish an update | As soon as you select **Save** |
| Dashboards | Supported | Not supported |
| Does removing a user also remove semantic model access? | No, you remove it manually | Yes, for access granted by the org app |
| Do users need to install it? | Yes, to see it in app lists, unless it's installed for them automatically | No |

Choose a workspace app if you need a release step between editing and reading, or if you use dashboards. Choose an org app if one workspace serves several audiences that deserve separate apps, or if clean access removal matters most.

One org app setting needs care. If **Access to hidden content** is on for even one audience, everyone with access to at least one audience can access all items in the app.

## How do you see who has access to a Power BI report?

For a single report, open **Manage permissions** (step 3). For the whole tenant, start with organization-wide links. Steps 1 and 2 use admin APIs and need a Fabric administrator or a service principal.

1. **List organization-wide links.** `GET https://api.powerbi.com/v1.0/myorg/admin/widelySharedArtifacts/linksSharedToWholeOrganization` returns every report shared this way, including who shared it. Long results arrive in chunks, so follow the `continuationUri`.
2. **List the users of a critical report.** `GET https://api.powerbi.com/v1.0/myorg/admin/reports/{reportId}/users` returns each user or group with its access right, such as `Read` or `ReadReshare`.
3. **Check in the portal.** Select **Share** on the report, then **More options (...)** > **Manage permissions**. **Advanced** opens the full page with direct access, pending requests and related content.

Both calls are limited to 200 requests per hour, so plan tenant-wide scripts around that. The first call doesn't cover links for specific people. For recurring checks, see [auditing semantic model access drift](https://www.m365.fm/community/u/mirko-p/blog/audit-power-bi-semantic-model-lineage-access-drift/).

## How do you replace shared report links with an app?

Publish the app first, move people second, and remove old links last. This 30-day schedule is my suggestion:

- **Days 1–5, inventory:** run the two API calls and note the owner of each widely shared report.
- **Days 6–10, stop new sprawl:** limit the tenant setting **Allow shareable links to grant access to everyone in your organization** to a small security group. Microsoft recommends this restriction. Review existing links separately.
- **Days 11–20, build:** move reports out of personal workspaces, test RLS with real reader accounts, and publish one app per subject area with groups as audiences.
- **Days 21–25, switch:** send the app link and ask readers to replace their bookmarks.
- **Days 26–30, clean up:** remove old links and direct access, including access to related content such as the semantic model. Then run the user list again to confirm.

Access adds up: someone who loses a link may still get in through another link or a workspace role.

If you release through stages, plan the app update as its own step. [Fabric deployment pipelines](https://www.m365.fm/community/u/mirko-p/blog/use-fabric-deployment-pipelines-promote-dev-test-production/) don't update a workspace app's content or settings.

## Sources

- [Ways to collaborate and share in Power BI (Microsoft Learn)](https://learn.microsoft.com/en-gb/power-bi/collaborate-share/service-how-to-collaborate-distribute-dashboards-reports)
- [Share Power BI reports and dashboards (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-share-dashboards)
- [Report consumer security planning (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-security-report-consumer-planning)
- [Get started with org apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/explore-reports/org-app-items)
- [Publish a workspace app in Power BI (Microsoft Learn)](https://learn.microsoft.com/power-bi/collaborate-share/service-create-distribute-apps)
- [Export and sharing tenant settings (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal-export-sharing)
- [Admin API: links shared to whole organization (Microsoft Learn)](https://learn.microsoft.com/en-us/rest/api/power-bi/admin/widely-shared-artifacts-links-shared-to-whole-organization)
- [Admin API: get report users (Microsoft Learn)](https://learn.microsoft.com/en-us/rest/api/power-bi/admin/reports-get-report-users-as-admin)
- [Understand the deployment process (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/understand-the-deployment-process)
