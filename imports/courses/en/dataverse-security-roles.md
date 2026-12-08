# SEO metadata

| Field | Value |
|---|---|
| Meta title | Dataverse Security Roles: Business Units, Teams, Columns (55 characters) |
| Meta description | Design Dataverse security roles that scale: business units, Entra group teams, sharing, column security and the app shortcuts that leak data anyway. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/` |
| Main keyword | Dataverse security roles |
| Search intent | Practical and informational: "How do I design Dataverse security roles, business units and teams so users see exactly the data they should, and how do apps still leak data around that model?" Audience: Power Platform makers moving to Dataverse, Power Platform admins, solution architects |
| Secondary keywords | Dataverse business units, record ownership across business units, Dataverse access levels, Entra group teams Dataverse, owner team vs access team, column-level security Dataverse, masking rules, environment security group, implicitly shared connections, Power Platform tenant isolation |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,571 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Dataverse security roles business units teams column-level security best practices". Page one is dominated by Microsoft Learn: the "Security concepts in Microsoft Dataverse" admin article, several training modules ("Understand the Dataverse security model", "Manage business units and teams", "Access to Dataverse") and the sovereign cloud page "Access controls for Dataverse and Power Platform". Community blogs follow with single-topic posts on roles or business units.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Security concepts in Microsoft Dataverse" (updated November 2, 2026) | 3,000 | authoritative; matrix model, Entra group team pattern, cumulative privileges | reference style; no design order, no worked example, no troubleshooting sequence; nothing on app-side leaks |
| Microsoft Learn training modules on the Dataverse security model | 500 to 1,000 per unit | step-by-step exercises | split across many units; no decisions, no "what goes wrong" |
| learn.microsoft.com "Column-level security to control access" (updated September 21, 2026) | 1,800 | complete steps, masking, unsupported columns | separate from roles and teams; the reader has to connect the layers |

**Gaps this article fills:** No ranking page puts all six layers in one order of work, from the environment security group to column masking, and none explains why a correct Dataverse model still leaks data when an app uses an implicitly shared SQL connection, client-side filters or cross-tenant connections. This article adds a design order, two worked examples, a "why can't this user see the record" checklist and the late-2026 admin changes (self-elevation, record ownership across business units). Licensing and environment governance are left to unit 8; data modeling is unit 5.

---

# Dataverse Security Roles: Business Units, Teams and the Layers That Stop Data Leaks

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Dataverse security roles define what a user may do with each table: create, read, write, delete, append, append to, assign and share, at the user, business unit, parent and child business unit, or organization level [1]. Roles work inside a larger model. An environment security group decides who gets in, business units set data ownership boundaries, teams hand out roles to groups, sharing handles exceptions, and column-level security hides single fields [1][2][3]. Design the model around data ownership, assign roles through Microsoft Entra group teams, and test with a non-admin account.

> **Key takeaways**
> - Privileges are cumulative. "A user receives the broadest access granted by all their roles and team memberships" [1]. You can never take access away with a second role.
> - New users land in the root business unit [1]. Moving them to the right unit belongs in onboarding.
> - Assign roles to Entra group teams, not to individuals. Joiners and leavers then follow group membership [1].
> - Column-level security does not apply to System Administrators, and a secured column with no profile is visible only to them [2].
> - Power Platform administrators are no longer automatically System Administrators in Dataverse and must self-elevate before assigning roles [3].
> - A perfect Dataverse model does not protect data an app reads through an implicitly shared SQL connection. Client-side filters "can be bypassed" [6].

> **About this unit:** This is unit 7 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers the Dataverse security model and the app-side gaps that bypass it. The previous unit compares [Dataverse, SharePoint lists and Dataverse for Teams](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-vs-sharepoint-lists/). The next unit covers [governance at scale with Managed Environments](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/).

## Why Dataverse security is a model, not a checklist

The first video in this unit, "4 Layers of Dataverse Security: Roles, Teams, and Business Units", runs about 83 minutes. Its core idea fits in one sentence: a security model scales only when it is built on ownership and hierarchy. Every access request you approve one by one is a decision the model should have made already.

The second video, "Is Your PowerApp Leaking Data? Hidden Governance Gaps Explained", starts with the scenario every architect fears. An app goes live, and weeks later compliance finds that it copies European customer data to a US tenant. The lesson: Dataverse security protects data inside Dataverse. Connections, app shortcuts and cross-tenant traffic need their own controls.

This article assumes you know tables and relationships from [unit 5 on Dataverse data modeling](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/).

## The six layers at a glance

Dataverse access is decided in layers. Each one answers a different question.

| Layer | Question it answers | Main control |
|---|---|---|
| 1. Environment access | Who can enter the environment at all? | Entra security group on the environment, licenses [3] |
| 2. Business units | Which part of the organization owns this data? | Root and child business units [1] |
| 3. Security roles | What may this person do with each table? | Privileges and access levels [1] |
| 4. Teams | How do we grant roles and ownership to groups? | Owner teams, access teams, Entra group teams [1] |
| 5. Ownership and sharing | Who owns this row, and which exceptions exist? | Record owner, owning business unit, sharing [1] |
| 6. Column-level security | Which fields stay hidden even when the row is visible? | Column security profiles, masking rules [2] |

Two rules explain most surprises:

1. **Access adds up.** Roles and team memberships combine to the broadest access [1]. If one role grants organization-wide read on contacts, no other role can hide a single contact.
2. **Layers do not grant each other.** Column-level security "doesn't grant access to a record. A user must already have record access before a column security profile can grant access to secured columns" [1]. A security group on the environment does not assign roles either [3].

## Layer 1: environment access with a security group

The outer wall is the environment. To limit an environment to a group, sign in to the Power Platform admin center as a Power Platform administrator or Dynamics 365 administrator, go to **Manage** > **Environments**, select the environment, select **Edit**, and set the **Security group** [3].

What happens next, according to Microsoft [3]:

- Licensed members of the group are created as users in the environment. Members you add later are added; members you remove are disabled.
- If you associate a group with an environment that already has users, **every user who is not a member is disabled**. Plan the change for a quiet hour and check the group first.
- Microsoft Entra security groups and Microsoft 365 groups are supported. On-premises Active Directory groups are not.
- A user with the Power Platform Administrator role who is not in the group still shows as active and can sign in.

Two limits matter in practice. Security groups cannot be assigned to the **default** or **developer** environments [3][4]. And a security group only lets users in. Users "can't access environments until they're assigned at least one security role for that environment", and without one "they get a data access denied error when trying to run an app" [3].

**Nested groups need extra care.** Members of a nested group are not pre-provisioned. Either create a Dataverse group team for the nested group and assign it a role, or let each member sign in once, after which a role is still required [3].

**A recent admin change.** Power Platform, Dynamics 365 and Global Administrators are no longer automatically assigned the Dataverse System Administrator role. They must self-elevate before they can assign roles [3]. Older videos and blog posts that assume "the tenant admin sees everything in Dataverse" are out of date. The least-privileged way to assign roles is the System Administrator security role or a custom role with at least Read and Assign on the Security Role table [3].

## Layer 2: business units as ownership boundaries

"Every Dataverse database has one root business unit." Child units "divide users and data into smaller security boundaries" [1]. Every user belongs to one business unit. By default, the user's business unit owns the records that user creates [1].

**Where new users land:** "When a user first accesses the environment, Dataverse creates the user in the root business unit" [1]. If your roles grant business unit access, a user who stays in the root unit by mistake can end up with far more reach than intended, or with none at all. The video makes the related point that roles are tied to a business unit: when you move a user, check the role assignments in the new unit before the user calls the help desk.

### Hierarchical model or matrix model

| Model | How it works | Fits |
|---|---|---|
| Hierarchical (classic) | Users see data of their own business unit and, with parent and child access levels, units below it [1] | Clear organizations where each department owns its data |
| Matrix ("modernized business units") | Turn on **Record ownership across business units**; users get roles from each business unit whose data they need, and records can be owned by a user from another unit [1] | Regional managers, shared service centers, subsidiaries that work together |

To enable the matrix model: Power Platform admin center > **Manage** > **Environments** > select the environment > **Settings** > **Product** > **Features** > turn on **Record ownership across business units** > **Save** [1]. Two details from the documentation:

- A user can own a record in any business unit if one of their roles grants **Read** on that table. The user does not need a role from the record's owning business unit [1].
- To run model-driven apps, the user still needs a role from their own business unit with the required user settings privileges. The Basic User role shows which settings these are [1].

Changing a record's **Owning Business Unit** needs the feature on and local-level **Append To** on the Business Unit table, and "can cause cascading changes" [1]. Test on a copy first.

### Design rule: data ownership, not the org chart

The video's most useful design rule: model business units on **who owns the data**, not on the org chart. The org chart changes every year; data ownership rarely does. Ask one question per unit: "Is there a rule that only this group's own people may access its data?" If the answer is no, you probably do not need the unit. Keep the tree flat enough to explain on one slide.

## Layer 3: security roles, privileges and access levels

A security role is a set of privileges per table. The standard table privileges are "Create, Read, Write, Delete, Append, Append To, Assign, and Share" [1].

| Privilege | What it allows |
|---|---|
| Create | Add new rows |
| Read | See rows |
| Write | Change rows |
| Delete | Remove rows |
| Append | Attach this row to another row (for example, a note to a case) |
| Append To | Let other rows be attached to this row |
| Assign | Give the row to another owner |
| Share | Grant another user or team access to the row |

The access level decides how far each privilege reaches. "Most privileges support user, business unit, parent-child business unit, and organization access levels" [1].

| Access level | Reaches |
|---|---|
| User | Rows the user owns, rows shared with the user, rows owned by the user's teams |
| Business unit | All rows owned in the user's business unit |
| Parent: child business unit | The user's business unit and all units below it |
| Organization | All rows in the environment |

Organization-owned tables are different: "A privilege either applies to all records or doesn't apply" [1]. The ownership type is chosen when you create a table "and you can't change it later" [1]. That is a data modeling decision with security consequences, so settle it in the design phase.

### How to build roles that stay maintainable

These are our recommendations, based on the cumulative rule above:

1. **Start small.** Give everyone a base role with what all users need, then add task roles such as "Case agent" or "Regional manager". Because access adds up, small roles combine cleanly.
2. **Never build a "deny" role.** It does not exist. If a user sees too much, find the role or team that grants it and narrow that one.
3. **Name roles by job, not by person,** and keep them in a solution so every environment stays identical.
4. **Watch Append and Append To.** Many "can't save the record" errors are a missing Append To on the parent table, not a missing Write.

**Preview worth watching:** filtered record ownership lets column-value filters in security roles control row-level access. It is in preview as of December 2026, and Microsoft notes that preview features "aren't meant for production use" [1].

## Layer 4: teams that carry roles and ownership

Teams turn one-to-one role assignments into group assignments.

| Team type | Owns records? | Has security roles? | Use for |
|---|---|---|---|
| Default business unit team | can | yes | Everyone in a business unit; Dataverse manages membership and "You can't manually add or remove its members" [1] |
| Owner team | yes | yes | A department that owns records together; "Every team member receives direct access to the team's records" [1] |
| Access team | no | no | Access to specific shared records, often created from an access team template [1] |
| Microsoft Entra group team | yes | yes | Role assignment driven by an Entra security group [1] |

### The Entra group team pattern

Microsoft's recommended setup, for each business unit [1]:

1. Create a Microsoft Entra security group.
2. Create a Dataverse group team for that security group.
3. Assign the business unit's security role to the group team.
4. Add users to the Entra security group.

For matrix access, "add users to the Microsoft Entra security group for each business unit they need to access" [1]. The benefit is operational. Joiners, movers and leavers are handled by HR-driven group membership in Entra, not by tickets in Dataverse. Access reviews in Entra then also cover Dataverse access.

**Check the role's Member's privilege inheritance setting.** With **Team privileges only**, user-level privileges from a team role reach only team-owned records, and members create records owned by the team. **Direct User (Basic) access level and Team privileges**, the default for new roles, lets members own and access their own records [11]. Roles assigned through group teams usually need the second option.

Keep two groups apart: the **environment security group** decides who may enter; the **group teams** decide what people can do inside. Using one group for both makes later changes risky.

## Layer 5: record ownership and sharing for exceptions

Every row in a user- or team-owned table has an owner and an owning business unit. Ownership plus the access level of the role decides most access. Sharing covers the rest.

Microsoft is direct about sharing: "Use sharing only for exceptions because it performs less efficiently and can be harder to troubleshoot than role-based access. Sharing with a team is more efficient than sharing separately with each user" [1].

If your team shares hundreds of records every week, the roles or business units are wrong. Access team templates are the exception that scales: they create a team per record automatically [1].

For canvas apps that need row filters beyond what roles provide, our community post on [record-level security for canvas apps in Dataverse](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/) collects the options.

## Layer 6: column-level security and masking

Column-level security controls who can view or set single fields [2]. It is organization-wide and applies to every data access request, from model-driven apps to the API.

**Step by step [2]:**

1. In make.powerapps.com, go to **Solutions**, open an unmanaged solution with the table, select the table, then under **Schema** select **Columns**.
2. Select the column, expand **Advanced options**, and under **General** select **Enable column security**. Save.
3. Optionally choose a **masking rule**, for example to show only part of a value.
4. In the Power Platform admin center, go to **Manage** > **Environments** > your environment > **Settings** > **Users + permissions** > **Column security profiles**.
5. Create a profile, add teams or users, and set per column **Read**, **Update**, **Create** and, for masked columns, **Read unmasked**.

| Permission | Options | Effect [2] |
|---|---|---|
| Read | Allowed, Not Allowed | View the column; masked if a masking rule applies |
| Read unmasked | All Records, One record, Not Allowed (default) | Whether code may request the unmasked value |
| Update | Allowed, Not Allowed | Change the value |
| Create | Allowed, Not Allowed | Set the value on a new row |

**Five traps from the documentation [2]:**

- A secured column without any profile is readable only by System Administrators. Everyone else sees a lock icon.
- System Administrators are never restricted. Test with an account that does not have that role.
- Calculated and prompt columns can show data from a secured column. Secure the source and the derived column.
- Composite columns such as `fullname` or `address1_composite` combine several columns. Secure all components.
- Lookup, formula and primary name columns, virtual table columns and system columns such as `createdon` cannot be secured. File and image columns can be secured but not masked.

Changes take effect after users refresh the browser, and Purview audit events show secured before-and-after values as "*" [2]. Masking rules are listed among the Managed Environments features [9], which links this layer to the licensing discussion in unit 8.

## How apps leak data even with a correct Dataverse model

The second video's message: low-code does not mean low responsibility. Every shortcut taken to launch a form or automate a workflow has a security equivalent. These are the four leaks we see most often.

### Leak 1: implicitly shared connections

When you share a canvas app, some connections are shared with it. "When you share an app that uses a connection that can be shared, the app connection is **implicitly shared** along with the app" [5]. SQL Server with SQL or Windows authentication is the classic example [5][6].

With an implicit connection, "the end user's credentials are **not** used to authenticate" [6]. Worse, the older implicit connection "actually distributes a connection object to the end user", who can then use it "in any new apps they create" [6]. Any filter or read-only setting you built into the original app no longer applies. Microsoft's conclusion: "You can't rely on the security of data through filtering or other client-side operations to be secure" [6].

**Fix:** convert to secure implicit connections and also revoke the connections you already shared [6]. Better still, use Microsoft Entra authentication so each user connects with their own identity, and enforce row-level security in SQL Server itself [6]. Dataverse, OneDrive and SQL Server with Entra authentication require each user to create their own connection [5].

### Leak 2: filters in the app instead of roles in Dataverse

A gallery filtered with `Filter(Orders, Region = varUserRegion)` looks secure. It is not. The user can open the same table in another app, in Excel or through the API, and Dataverse returns whatever the roles allow. App filters are for usability, not security.

### Leak 3: cross-tenant connections

By default, Power Platform allows connections to other tenants: tenant isolation is **Off** [7]. A maker can sign in to a connector with an account from another tenant and move data there. With tenant isolation on, inbound and outbound cross-tenant connections "are blocked by Power Platform even if the user presents valid credentials to the Microsoft Entra-secured data source" [7].

Turn it on under **Security** > **Identity and access** > **Tenant isolation** > **Restrict cross-tenant connections**, and add an allow list for partner tenants (up to 500 rules) [7]. Two limits: it only covers connectors with Entra ID authentication, and the Azure DevOps connector is not enforced, so use data policies for it [7]. Policy changes take about an hour to be assessed against active apps and flows [7]. Our glossary entry on [Power Platform tenant isolation](https://www.m365.fm/entity/power-platform-tenant-isolation/) has a short summary.

### Leak 4: unrestricted connector combinations

A flow that reads Dataverse and posts to a consumer storage service moves data out without touching any role. Data policies sort connectors into Business, Non-business and Blocked groups, and connectors from different groups cannot be combined [8]. Unit 8 covers the policy design; for this unit, remember that roles protect rows, and data policies protect the paths data can take.

## Worked example 1: one sales team, two subsidiaries

**Situation:** Two subsidiaries, North and South, own their accounts and opportunities. Reps see only their subsidiary, two regional managers work across both, and finance reads everything.

**Design:**

| Element | Setup |
|---|---|
| Environment | Production, security group "PP-Sales-Prod-Users" [3] |
| Business units | Root (Company) > North, South [1] |
| Feature | Record ownership across business units on [1] |
| Roles | "Sales base" (business unit Read, user-level Create and Write on accounts and opportunities; Append and Append To as needed), "Finance reader" (organization-level Read) |
| Teams | Entra group teams "Sales-North" in North and "Sales-South" in South, each with "Sales base"; "Finance" in the root unit with "Finance reader" [1] |
| Regional managers | Members of both Sales-North and Sales-South groups, so they get the role in each unit [1] |
| Exceptions | Access team template on opportunities for deals with external specialists [1] |

**Why business unit Read?** With user-level Read, reps would not see colleagues' accounts in their own subsidiary, and regional managers would see only their own records in both units.

**Test plan:** sign in as a North rep, a regional manager, a finance user and a brand-new user, all without admin roles, and compare what each sees with the design.

## Worked example 2: salaries in an HR table

**Situation:** An HR app stores employee records. Line managers may see their team's records but not the salary. HR business partners see salaries. A wider HR assistant group may see only a masked value.

**Design:**

1. Row access through roles: managers get a role with business unit read on the employee table; HR has organization read.
2. Secure the `salary` column and any calculated column that uses it, such as `annual_bonus_estimate` [2].
3. Add a masking rule to `salary` [2].
4. Create the profile "HR salary full": HR business partners team, Read allowed, Read unmasked allowed for one record.
5. Create the profile "HR salary masked": HR assistants team, Read allowed, Read unmasked not allowed.
6. Managers get no profile and see a lock icon [2].

**Check:** a prompt column that summarizes the employee record could still reveal the salary. Secure it too, or remove the salary from its inputs [2].

## Why can't this user see the record? A troubleshooting order

Work through the layers from the outside in. It saves hours.

1. **Is the user in the environment?** Check the environment security group and the license. Non-members of a group-secured environment see "You aren't a member of the environment's security group" [3].
2. **Does the user have any role?** No role means "data access denied" [3].
3. **Which business unit is the user in?** New users start in the root unit [1].
4. **What do all roles and teams grant together?** Remember that access adds up [1]. Check team memberships, including Entra group teams.
5. **Who owns the record, and in which business unit?** Compare with the access level of the role.
6. **Is the record shared?** Check sharing on the record and access teams.
7. **Is a column hidden?** A lock icon means column security, not a missing row [2].
8. **Did the browser refresh?** Column security changes need a refresh [2].
9. **Is the tester an admin?** System Administrators bypass column security and see everything [2].

"Why does this user see too much?" follows the same order. Usually an organization-level privilege or a forgotten team membership is the cause.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Adding a security group to an environment with users, without checking membership | Non-members are disabled at once [3] | Compare user list and group first; change in a quiet hour |
| Leaving new users in the root business unit | Wrong or missing access [1] | Assign the unit in onboarding, ideally through group teams |
| Building a "restriction" role | Privileges are cumulative; it cannot work [1] | Narrow the role that grants too much |
| Assigning roles to individuals | Leavers keep access; tickets pile up | Entra group teams [1] |
| Testing as a System Administrator | Admins bypass column security [2] | Test with non-admin accounts |
| Securing a column but not its calculated copy | The value leaks through the derived column [2] | Secure both |
| SQL connection with SQL authentication in a shared app | Users get the maker's credentials [6] | Entra authentication, secure implicit connections, SQL row-level security |
| Tenant isolation left off | Data can move to other tenants [7] | Turn it on with an allow list |

## Limits and licensing (as of December 2026)

- **Licensing:** users of Dataverse apps need premium licensing; unit 8 covers the Managed Environments enforcement from February 2027.
- **Environment security groups** do not work on default or developer environments [3]. Use data policies and Managed Environments controls there.
- **Column security** cannot cover lookup, formula, primary name, virtual table or system columns [2].
- **Filtered record ownership** in security roles is preview as of December 2026 [1].
- **Ownership type** of a table cannot be changed after creation [1].
- **Audit:** Purview captures Dataverse activity logs only for production environments, and you must turn on logging per environment [10]. Without it you cannot prove who read what.
- **Implicit connections:** detection of old implicitly shared connections relied on the CoE toolkit [6], which Microsoft no longer maintains (see unit 8). Plan a manual review of SQL-based canvas apps.

## FAQ

### What are Dataverse security roles?
A security role is a set of privileges per table: Create, Read, Write, Delete, Append, Append To, Assign and Share, each at the user, business unit, parent and child business unit, or organization level [1]. Users get roles directly or through teams.

### Can a security role remove access granted by another role?
No. Privileges are cumulative, and a user gets the broadest access from all roles and teams together [1]. To reduce access, narrow the role or team that grants it.

### What is the difference between an owner team and an access team in Dataverse?
Owner teams own records and have security roles. Access teams have no roles and own nothing; they give a group access to specific shared records [1].

### How do I give a user access to two business units?
Turn on **Record ownership across business units** and give the user a role in each business unit, ideally by adding them to the Entra security group of each unit's group team [1].

### Why does a user get "data access denied" in Dataverse?
Usually the user has no security role in the environment. A license and environment access alone are not enough [3].

### Does column-level security apply to System Administrators?
No. Data is never hidden from System Administrators. Test with an account without that role [2].

### Can a Power Apps canvas app leak data even with Dataverse security?
Yes. Implicitly shared connections such as SQL Server with SQL authentication pass the maker's credentials to users, and client-side filters can be bypassed [5][6]. Cross-tenant connections are allowed until you turn on tenant isolation [7].

## Conclusion and next steps

Dataverse security is a model in six layers. The environment security group decides who enters, business units define ownership, roles define actions, teams distribute roles, sharing handles exceptions and column profiles hide single fields. Design it around data ownership, assign everything through Entra group teams and test from the outside in with non-admin accounts. Then close the gaps around the model: implicit connections, client-side filters and cross-tenant traffic.

Next steps:

1. Draw your business unit tree on one slide and remove units that do not protect data.
2. List every role assignment to individuals and move them to group teams.
3. Review canvas apps that use SQL Server connections.
4. Turn on tenant isolation with an allow list.
5. Continue with [unit 8 on Managed Environments and governance at scale](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/), where these controls meet data policies and licensing. Unit 19 later shows how roles and solutions travel through [ALM pipelines](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).

All units are on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked today.

1. Security concepts in Microsoft Dataverse (last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds (S)
2. Column-level security to control access (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/field-level-security (S)
3. Control user access to environments with security groups and licenses (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/control-user-access (S)
4. Environments overview (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/environments-overview (S)
5. Share resources used by canvas apps (last updated July 8, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/powerapps/maker/canvas-apps/share-app-resources (S)
6. Use Microsoft SQL Server securely with Power Apps (last updated May 21, 2025). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/connections/sql-server-security (S)
7. Cross-tenant inbound and outbound restrictions (tenant isolation) (last updated December 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/cross-tenant-restrictions (S)
8. Manage data policies (last updated April 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/prevent-data-loss (S)
9. Managed Environments overview (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/managed-environment-overview (S)
10. Activity logs overview (Power Platform activity logging in Microsoft Purview) (last updated April 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/activity-logging-auditing/activity-logs-overview (S)
11. Security roles and privileges (last updated December 9, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/security-roles-privileges (S)

Competitor pages read for the competitive analysis (not cited in the article): Microsoft Learn training modules "Understand the Dataverse security model" and "Manage business units and teams" (search results only).

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 7 "Dataverse security layers". Videos: UNSjglOuzeE "4 Layers of Dataverse Security: Roles, Teams, and Business Units" (1:23:01; concepts current), bSWFuzKsWcs "Is Your PowerApp Leaking Data? Hidden Governance Gaps Explained" (21:23; governance argument current). Content checked against German transcripts (sampled) and the big guide.
- Outdated in older material: the assumption that tenant or Power Platform admins are automatically Dataverse System Administrators. They must now self-elevate [3]; the exact start date is not given on the page. Flagged in the article without attributing it to a specific video statement.
- Boundaries: data modeling is unit 5; Dataverse vs lists is unit 6; data policies, Managed Environments and licensing are unit 8; ALM is unit 19. The sister beginner course covers app sharing basics; this article stays at model design and troubleshooting level.
- Our recommendation, not from a source: role design rules (base plus task roles, no deny role, naming), "data ownership, not org chart", separating environment group from group teams, troubleshooting order, both worked examples.
- Source [3] last updated August 28, 2026 (confirmed in round A).
- Volatile: self-elevation behavior [3], filtered record ownership preview [1], tenant isolation known issues [7]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 7 section of `microsoft-power-platform-guide.md`, video titles and sampled German transcripts, and 10 sources opened today (all Microsoft Learn).
- Re-verified from the guide: layers, cumulative privileges, Entra group team pattern, root business unit, column security steps and traps [1][2][3]. New: self-elevation and nested groups [3], Read unmasked [2], implicit connections [5][6], tenant isolation [7], Purview logging [10].
- Internal links: course page (3x), units 5, 6, 8, 19; community post canvas-apps-record-level-security-dataverse-beyond-roles (verified in data/sidebar_related.json); entity power-platform-tenant-isolation (verified in data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,513.

### Round A: fact check 2026-12-04

- Re-verified: security concepts quotes, business units, teams, record ownership across business units path, preview label [1]; column security steps, permissions and traps [2]; environment security group behavior, nested groups, self-elevation, least-privileged role [3]; implicit connections [6]; tenant isolation (Off by default, 500 rules, about one hour, Azure DevOps) [7]. All correct.
- Corrected: the "at least one Dataverse security role" sentence was not a verbatim quote; replaced with the page wording [3]. "Late-2026 admin change" softened to "recent" (the page gives no start date). Added last-updated date to [3].
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,520.

### Round B: critic/SEO/expert 2026-12-04

- Expert: worked example 1 was inconsistent (user-level Read would give regional managers only their own rows); "Sales base" now has business unit Read. Added the Member's privilege inheritance setting for team-assigned roles (new source [11], opened today). Clarified the HR masking scenario.
- SEO: meta title 55 and description 148 characters; keyword in H1, intro, Layer 3 H2; 7 FAQ; course page 2x; prev (unit 6) and next (unit 8) links correct.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,571.
