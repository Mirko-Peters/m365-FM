---
title: "Power BI RLS Not Working? Causes and Fixes"
summary: "Power BI RLS not working? Usually the viewer has an edit role, the UPN does not match the mapping table, or additive roles grant extra rows."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [row-level-security, power-bi, power-bi-service, dax, semantic-model]
video: oa4q2dfdQaU
video_title: "Implementing Row Level Security in Power BI with Fabric   How DAX, Roles and Relationships Really De"
video_date: 2026-10-30
keypoints:
  - "RLS only restricts users with Viewer permissions. Workspace Admin, Member and Contributor roles are not filtered."
  - "In Power BI Desktop, USERNAME() returns DOMAIN\\User. In the Power BI service, USERNAME() and USERPRINCIPALNAME() both return the user principal name."
  - "Roles are additive: a user in two roles sees the rows of both, so one broad role cancels a narrow one."
  - "Microsoft 365 groups and groups created in Power BI cannot be RLS role members. Security, distribution and mail-enabled groups can."
  - "RLS filters propagate only through active relationships, and Test as role does not work for DirectQuery models with SSO."
  - "My rule of thumb: test every role in the service with a real Viewer account before you share the report."
faq:
  - q: "Why does the report owner see all rows even though RLS is set up?"
    a: "Microsoft Learn states that RLS does not apply to workspace Admin, Member or Contributor roles, because they can edit the semantic model. The owner is almost always in one of these roles. Test with Test as role or with an account that has only the Viewer role."
  - q: "Can a service principal be filtered by RLS?"
    a: "No. Learn says service principals cannot be added to an RLS role, so RLS is not applied for apps that use a service principal as the final identity. If an embedded app must respect user-level filters, Learn points to the effective identity feature of the Power BI REST API."
  - q: "Why does a user suddenly see no data after a name change?"
    a: "Dynamic RLS compares the signed-in user principal name with a value stored in your mapping table. Learn names a UPN that is not stored, entered incorrectly or changed after a name change as a reason for empty reports. Update the mapping table and refresh the model."
  - q: "Does RLS hide columns or measures?"
    a: "No. RLS filters rows only. A user who can see a row sees all its columns. To hide tables or columns, Learn points to object-level security."
  - q: "Can I use a Microsoft 365 group from Teams as an RLS role member?"
    a: "No. Learn lists distribution groups, mail-enabled groups and Microsoft Entra security groups as supported. Microsoft 365 groups are not supported and cannot be added to any RLS role. Create a security group for the audience instead."
---

When Power BI RLS is not working, the cause is rarely the DAX syntax. In most cases the person testing has a workspace edit role (Admin, Member or Contributor) that RLS ignores, the user principal name (UPN) returned in the service does not match the mapping table, or group membership and additive roles grant more rows than intended. Check those three before you rewrite any filter.

Row-level security (RLS) in Power BI is a set of roles with DAX filters on a semantic model. Each filter returns TRUE or FALSE per row, and only TRUE rows stay visible. That sounds like one switch, but the result depends on four moving parts: the workspace role of the viewer, the role membership, the identity function in the rule and the relationships that carry the filter. A gap in any one of them leaks or blocks data without an error message.

## Why is Power BI RLS not working for some users?

Power BI RLS fails for a user when that user is exempt from RLS, is not a member of any role, or matches a different role than you expect. Use this table to narrow it down.

| Symptom | Most likely cause | Fix |
|---|---|---|
| Author or colleague sees all rows | Admin, Member or Contributor role in the workspace | Give consumers the Viewer role, test with Test as role |
| Works in Desktop, wrong in the service | Rule or mapping table expects `DOMAIN\User` | Use `USERPRINCIPALNAME()` and store UPNs |
| User sees nothing | UPN missing, misspelled or changed in mapping table | Correct the mapping and refresh |
| User sees too much | Member of two roles, roles are additive | One role per audience, end rules with `FALSE()` |
| Group added, still no access | Microsoft 365 group or group created in Power BI | Use a Microsoft Entra security group, distribution group or mail-enabled group |
| Filter does not reach a fact table | Inactive relationship or wrong direction | Filter the dimension, use active relationships |

## Why do I see all the data when I test my own report?

Because RLS only restricts users with Viewer permissions. Microsoft Learn states that it does not apply to workspace Admin, Member or Contributor roles, since those roles can edit the semantic model.

This is the most common false alarm. The model author opens the report, sees everything and assumes RLS is broken. It is working as designed. Viewers with Build permission, on the other hand, stay restricted, for example in Analyze in Excel. Learn's guidance adds that consumers should hold only Read permission on the semantic model when RLS must be enforced.

My recommendation: keep report consumers out of the edit roles completely. If a business user needs Contributor to publish, they also see every row, and no DAX can change that.

## Why does RLS work in Power BI Desktop but not after publishing?

The identity functions return different values. In Power BI Desktop, `USERNAME()` returns `DOMAIN\User` and `USERPRINCIPALNAME()` returns `user@contoso.com`. In the Power BI service, both return the user principal name.

A dynamic rule like `[UserEmail] = USERPRINCIPALNAME()` only works when the mapping table holds exactly the UPN the service returns. If you built and tested with `USERNAME()` against short Windows names, the rule matches nobody after publishing. Learn suggests a quick diagnostic: add a measure `Who Am I = USERNAME()` to a card visual and look at the value the model actually receives.

Two more points from Learn matter here. You cannot assign members in Desktop at all, so a role that tested fine locally has no members until you add them in the service. And roles previously defined in the service must be re-created in Desktop.

My rule of thumb: keep the identity function inside the role rule, compare it to a stored UPN column, and never derive per-user access in a calculated column. A calculated column is stored in the model and does not change with the viewer.

## Why does a user see no data at all?

An empty report under RLS almost always means that no role grants that user any rows. Check these causes in order:

- **No role membership.** Members cannot be assigned in Desktop, so a published role has nobody in it until you add users or groups in the service.
- **Unsupported group.** A Microsoft 365 group or a group created in Power BI cannot be a role member, so its users never get a role.
- **UPN mismatch.** Learn names a UPN that is not stored, entered incorrectly or changed after a name change as a reason for empty reports. Correct the mapping table and refresh the model.
- **Filter does not reach the data.** RLS filters propagate only through active relationships, so check the path from the filtered dimension to the fact table.

The `Who Am I` card measure from the previous section shows the exact value to compare against the mapping table.

## Why does a user see more rows than their role allows?

Usually because roles are additive. Learn states that a user mapped to several roles gets the combined rows of all of them. There is no "once denied, always denied".

Learn's own example is a Workers role with `FALSE()` and a Managers role with `TRUE()`. A user in both sees all rows. This is where stale group membership hurts: someone moves from Sales to HR, stays in the old group, and now holds two roles. Learn recommends one role that grants all permissions a single report user needs instead of mapping that user to several roles.

The same guidance warns about unsafe dynamic rules. An `IF(USERNAME() = "Worker", filter, TRUE())` rule returns all rows for any misspelled or unexpected value. End the logic with an explicit `FALSE()` so unknown users see nothing.

## Which groups can be added to an RLS role?

Distribution groups, mail-enabled groups, Microsoft Entra security groups and individual users, including users outside your organization. Microsoft 365 groups are not supported, groups created in Power BI cannot be added, and service principals cannot be role members.

Learn recommends mapping security groups to roles where possible. That moves membership hygiene to Microsoft Entra ID, where access reviews and joiner-mover-leaver processes already run. My recommendation: name each security group after the role it feeds, and review it on the same cycle as other access to sensitive data.

## How should you test RLS before sharing a report?

Use **Test as role** in the Power BI service, then confirm with a real Viewer account. In the workspace, open **More options** for the semantic model, select **Security**, then **More options** next to a role and **Test as role**. **Now viewing as** lets you test other roles, combinations or a specific person.

Know the gaps. Test as role does not work for DirectQuery models with single sign-on, for paginated reports or for dashboards. It cannot validate Q&A visuals, quick insights visuals or Copilot. For dynamic RLS, Learn notes it evaluates `USERPRINCIPALNAME()` with your own identity, so it cannot show what a specific B2B guest or service principal would see.

Also check the model itself. RLS filters propagate only through active relationships, and Learn advises filtering dimension tables and letting relationships carry the filter. Using `USERELATIONSHIP()` with RLS can cause unexpected errors. Bidirectional security filtering is possible with **Apply security filter in both directions**, but Learn warns that it can hurt query performance. For a full manager-hierarchy pattern, see [Power BI dynamic row-level security with an organizational hierarchy](https://www.m365.fm/community/u/mirko-p/blog/power-bi-dynamic-row-level-security-with-org-hierarchy/).

## What can't RLS do in Power BI?

RLS filters rows, not columns or measures. A user who sees a row sees all its columns, and you cannot show summaries while hiding details. To hide tables or columns, use [object-level security](https://www.m365.fm/entity/object-level-security/). For live connections to Analysis Services, security lives in the on-premises model. If you are new to how models, roles and reports fit together, start with [what a semantic model in Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/).

My recommendation: treat [row-level security](https://www.m365.fm/entity/row-level-security/) as an access process, not a model setting. Recheck workspace roles, group membership and the mapping table whenever teams change.

## Sources

- [Row-level security (RLS) with Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Row-level security guidance in Power BI Desktop (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance)
