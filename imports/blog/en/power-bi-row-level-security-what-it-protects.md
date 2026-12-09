---
title: "Power BI Row-Level Security: What It Protects and What It Doesn't"
summary: "Power BI row-level security filters semantic model rows per user through roles. It protects Viewers only and doesn't hide columns or protect exported files."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [row-level-security, power-bi, semantic-model, object-level-security, power-bi-service, direct-lake]
video: dVrVQc5KUg8
video_title: "Power BI Row-Level Security: How to Protect Your Data"
video_date: 2026-11-28
keypoints:
  - "Power BI row-level security (RLS) restricts data access per user with row filters that are defined inside roles of a semantic model."
  - "RLS only restricts users with the Viewer role. Workspace Admins, Members and Contributors can edit the model, so RLS doesn't apply to them."
  - "Roles are additive: a user in two roles sees the union of both filters, so an allow-all role beats a deny-all role."
  - "RLS filters rows, not columns. To hide tables or columns from viewers, use object-level security (OLS)."
  - "RLS filters only propagate through active relationships. A table that the role filter doesn't reach stays unfiltered."
  - "Service principals can't be RLS role members, and Publish to web isn't available for reports that rely on RLS."
faq:
  - q: "Does row-level security in Power BI work with Direct Lake semantic models?"
    a: "Yes. Microsoft Learn states that RLS is supported for Direct Lake semantic models in Microsoft Fabric. If a query falls back to DirectQuery because of unsupported features, the RLS filters still apply, but performance can change. Test for fallback before you roll out."
  - q: "Can Power BI row-level security show totals but hide the detail rows?"
    a: "Not with RLS alone. Learn says users can always see either the details or the summarized data of the rows they're allowed to see. The RLS guidance describes a workaround with a hidden summary table, such as a calculated table or aggregation, but you must check that it doesn't disclose sensitive facts."
  - q: "Does RLS apply to embedded reports that use a service principal?"
    a: "Not automatically. Service principals can't be added to an RLS role, so RLS isn't applied when the service principal is the final effective identity. For per-user filtering in embedding, pass an effective identity through the Power BI REST API."
  - q: "Can I add Microsoft 365 groups or B2B guests to an RLS role?"
    a: "Microsoft 365 groups aren't supported and can't be added to RLS roles. Distribution groups, mail-enabled groups and Microsoft Entra security groups work. For B2B guests, Learn notes that security groups containing guests might not work as expected and suggests adding the guest directly by email address."
---

Power BI row-level security (RLS) is a semantic model feature that filters data rows per user, based on roles you define in Power BI Desktop. Everyone opens the same report, but each person only sees the rows their role allows. RLS protects Viewers only. It doesn't hide columns, protect exported files or apply to workspace editors.

That last part matters most in practice. The filter itself is reliable. The gaps sit around it: the wrong workspace role, an extra role membership, or a table the filter never reaches. This article explains what RLS covers, what it leaves open, and when you should use something else.

## What is row-level security in Power BI?

RLS is a set of DAX filter rules, stored in roles of a semantic model, that Power BI evaluates for every row of a table. A row stays visible only when the rule returns TRUE for that user.

Microsoft Learn defines it this way: RLS restricts data access for specific users of a semantic model, filters restrict data at the row level, and you define filters within roles. Three terms matter:

- **Role:** a named set of rules, for example "West Sales".
- **Rule:** a DAX expression on a table, such as `[Region] = "West"` (static) or `[UserEmail] = USERPRINCIPALNAME()` (dynamic).
- **Members:** users or groups mapped to the role in the Power BI service.

A filtered row isn't grayed out: it's removed from every visual, total and drill-down for that user.

## How do you set up row-level security in Power BI?

Setup is split between Power BI Desktop and the Power BI service:

1. In Power BI Desktop, open **Modeling** > **Manage roles** and create a role.
2. Add a DAX rule to a table, static or dynamic.
3. Publish the semantic model. You can't assign people to a role in Desktop.
4. In the service, open the semantic model's **More options** > **Security** and add members, ideally Microsoft Entra security groups.
5. Test with **View as** and **Test as role**, then with a real test Viewer (see the testing section below).

## Who does Power BI row-level security apply to?

RLS only restricts users with **Viewer** permissions in the workspace. It doesn't apply to **Admin**, **Member** or **Contributor**, because those roles can edit the semantic model.

Build permission doesn't change this: Learn notes that Viewers with Build permission who use Analyze in Excel still only see their RLS-filtered data. The workspace role is the usual reason behind "RLS isn't working" reports. If a manager is a Contributor in the workspace, every rule you wrote is irrelevant for them. People with no matching role see an empty report instead, and Learn notes that a filtered row shows the same message as a deleted or non-existing field, so the report looks broken.

| Who opens the report | Is RLS applied? |
|---|---|
| Workspace Viewer who is a role member | Yes, sees only the rows of their roles |
| Workspace Viewer without a role | Yes, typically sees no rows |
| Workspace Admin, Member or Contributor | No, sees all rows |
| App using a service principal as effective identity | No, service principals can't be role members |
| Anyone through Publish to web | Not possible, Publish to web isn't available for RLS reports |

My rule of thumb: when a report leaks data and the rules look correct, check the workspace role before you touch any DAX.

## What does row-level security not protect?

RLS secures rows inside the semantic model and nothing outside it. Learn documents most of these boundaries:

- **Columns and measures:** if a user can see a row, they see every column in it. RLS can't limit the columns or measures a user can access. Securing tables or columns is the job of [object-level security](https://www.m365.fm/entity/object-level-security/): for viewers without permission, Learn says, "it's as if the secured tables or columns don't exist." Like RLS, OLS only applies to Viewers.
- **Unconnected tables:** RLS filters only propagate through active relationships. A table the filter can't reach through the model stays fully visible.
- **Summaries with hidden detail:** you secure individual rows, so users see either the details or the summarized data of their rows. A safe company total with hidden detail needs a separate summary table.
- **Live connections:** for Analysis Services or Azure Analysis Services live connections, security is configured in that model. The **Security** option doesn't appear in Power BI.
- **Data that has left the model:** this one is my own addition, not a Learn quote. Source files, extracts and spreadsheets that were already exported are outside RLS. Protect those with their own permissions.

If you are unsure how tables and relationships fit together, start with [what a semantic model in Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/), because RLS is only as good as the model under it.

## Why do multiple roles show more data, not less?

Roles in Power BI are additive. A user in two roles sees the combined rows of both, not the narrower set.

The RLS guidance on Learn uses a payroll example: a Workers role filters the Payroll table with `FALSE()`, a Managers role with `TRUE()`. A user mapped to both sees all payroll rows. "Deny wins" logic from file systems doesn't exist here. Learn recommends creating a single role that grants all the permissions a user needs, instead of making them a member of several roles.

## Static or dynamic row-level security?

Static RLS hard-codes a value in each role. Dynamic RLS compares the signed-in identity with a mapping table, so one role serves everyone.

| | Static RLS | Dynamic RLS |
|---|---|---|
| Rule example | `[Region] = "West"` | `[UserEmail] = USERPRINCIPALNAME()` |
| New user or region | New role or new membership | One new row in the mapping table |
| Typical fit | A few fixed audiences | Many users, changing org structures |
| Main risk | Role sprawl | Identity value doesn't match the table |

The identity value differs by location. In Power BI Desktop, `USERNAME()` returns `DOMAIN\User` and `USERPRINCIPALNAME()` returns the UPN. In the service, both return the UPN. For B2B guests, Learn warns the format can include `#EXT#` and must be validated. For manager hierarchies, see [dynamic row-level security with an org hierarchy](https://www.m365.fm/community/u/mirko-p/blog/power-bi-dynamic-row-level-security-with-org-hierarchy/).

My recommendation: map Microsoft Entra security groups to roles wherever possible (Learn recommends this too), and review the mapping table whenever people change jobs or leave.

## How do you test Power BI row-level security?

Use **View as** in Desktop and **Test as role** in the service for a first check, then sign in as a real test Viewer before you trust the result.

Test as role has documented gaps. It uses your own identity for dynamic rules, so `USERPRINCIPALNAME()` returns your UPN, not the simulated user's. It doesn't work for DirectQuery models with single sign-on, for paginated reports or for dashboards. Q&A, Quick insights and Copilot can't be validated with it either.

## When should you not use row-level security?

When you only have a few simple, fixed audiences, Learn suggests publishing separate semantic models without roles instead. Advantages: better query performance, smaller models and support for features like Publish to web. Disadvantages: more workspaces, duplicated content, and no consolidated view for high-privilege users.

RLS adds filtering to every query. Learn's guidance is to measure visual durations in Performance Analyzer with and without **View as** before you scale. RLS is supported on Direct Lake models in Fabric, but a fallback to DirectQuery can change performance. My rule of thumb: use RLS when one model must serve many audiences, and separate models when you have two or three.

## Sources

- [Row-level security (RLS) with Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Row-level security guidance in Power BI Desktop (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)
- [Object-level security (OLS) (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/security/service-admin-object-level-security)
- [Publish to web from Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web)
