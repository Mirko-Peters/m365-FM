# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Apps Sharing Permissions: Who Sees Which Data (2026) (58 characters) |
| Meta description | Sharing a Power App does not share its data. Learn app roles, data source permissions and the Dataverse basics: security roles, teams, business units. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/` |
| Main keyword | Power Apps sharing permissions |
| Search intent | How-to and understanding: "I shared my Power App, why can't my colleagues see the data, and what permissions do they really need?" plus "What are Dataverse security roles, teams and business units in plain words?" Audience: new makers and Microsoft 365 power users who share their first app |
| Secondary keywords | share a Power App, Power Apps co-owner vs user, Power Apps user cannot see data, SharePoint permissions Power Apps, Dataverse security roles for beginners, Dataverse business units explained, Dataverse teams, Basic User role, share model-driven app |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,558 (H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Apps share canvas app security role Dataverse permissions". The first page is almost all Microsoft Learn: the canvas app sharing article (in several locales), the model-driven sharing article, the shared resources article, "Configure user security in an environment", a training exercise on app authorization and a Microsoft playbook page. Community threads ("Users don't have access to data even though SharePoint lists...", "Sharing app but not data source") fill the rest.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: Share a canvas app | 2,000 | exact share panel steps, co-owner vs user, groups | data permissions only as a warning, no mental model of why |
| Learn: Share a model-driven app | 1,000 | role-based sharing steps | assumes you already know roles, teams and business units |
| Learn: Security concepts in Dataverse | 3,000 | complete model | written for admins, no link back to "I just shared my app" |
| Community threads | 300 to 800 | real symptoms | partial answers, often outdated UI |

**Gaps this article fills:** No single page starts where a beginner starts: "I shared the app, but people see nothing or see too much." This article separates the two doors (app access and data access), shows what each data source needs, explains security roles, access levels, business units and teams in plain words with one mental model, and ends with a troubleshooting order and two worked examples. Deeper design topics (column security, hierarchy security, matrix access) are only named. Data storage choices are unit 7, SharePoint list apps are unit 8, and DLP policies are unit 18.

---

# Power Apps Sharing Permissions: Who Sees Which Data

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Sharing a Power App gives people the right to open the app. It does not give them the right to see the data behind it. Microsoft says it directly: "you must also manage permissions for the data source or sources on which the app is based" [1]. For a SharePoint list, users need access to the site [8]. For Dataverse, every user needs a security role, and the role decides which tables they can use and how many rows they can reach, based on business units, teams and record ownership [3][4].

> **Key takeaways**
> - There are two doors: the app (shared as **User** or **Co-owner**) and the data (permissions in SharePoint, Excel or Dataverse) [1][2].
> - Share with Microsoft Entra security groups, not with long lists of names. Microsoft recommends a security group above 100 users [1].
> - In Dataverse, a security role is a set of privileges per table, such as Create, Read, Write and Delete, each with an access level from "own rows" to "whole organization" [4].
> - Business units are the boundaries, teams carry roles for groups of people, and the record owner decides which rows fall inside a user's reach [4].
> - Access adds up. A user gets "the broadest access granted by all their roles and team memberships" [4]. A filter inside the app is not security.

> **About this unit:** This is unit 9 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you learn who sees which data when you share an app, and the basics of Dataverse security roles, teams and business units. The previous unit built [apps on SharePoint lists](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharepoint-list/). The next unit shows how to keep [flows from stopping silently](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/).

## Power Apps sharing permissions: two doors

Picture an office building. The app is the front door. The data is a set of filing cabinets inside. A key to the front door does not open the cabinets. Each cabinet has its own lock and its own list of who may open it.

Power Apps works the same way. When you select **Share** on an app, you hand out front door keys. The data stays where it lives, with its own permissions:

| Where the data lives | Who controls access | What the user needs |
|---|---|---|
| SharePoint list | SharePoint site and list permissions | Access to the site, as member (edit) or visitor (read) [8] |
| Excel file in OneDrive or SharePoint | File sharing | The file shared with them [2] |
| Dataverse | Security roles in the environment | At least one security role with privileges on the tables the app uses [3][6] |
| SQL Server with SQL authentication | The connection itself | Nothing extra, because the connection is shared with the app [2] |

The last row is the one that surprises people. Microsoft lists SQL Server with SQL or Windows authentication as a connection that is "implicitly shared with the app" [2]. Everyone you share the app with then works through your connection, not their own. Other connectors, including Dataverse, OneDrive for Business and SQL Server with Microsoft Entra authentication, "require users to create their own connections and explicitly grant security privileges" [2]. For a beginner, the safe rule is simple: prefer data sources where each user signs in as themselves. Then the data source can enforce its own permissions.

The video in this unit makes the same point from the Dataverse side. Most people think Dataverse security decides who can open the app. The video calls that the wrong layer. Opening an app is the easy part. The real question is: which rows can this user see, and why?

## Share a canvas app step by step

You need a saved and published app first. Unsaved changes are not visible to others, and every later change needs a save and publish again [1].

1. Go to make.powerapps.com and select **Apps**.
2. Select your app, then select **Share** on the command bar [1].
3. Enter the names of users or Microsoft Entra security groups [1].
4. Pick the permission level: **User** or **Co-owner** [1].
5. If the app uses Dataverse tables, choose the security roles in the same panel (more on that below) [1].
6. Add an optional message. In classic sharing you can tick **Send an email invitation to new users**, which sends an "Open the app" link [1].
7. Select **Share**.

### User or co-owner?

| Level | What the person can do | Give it to |
|---|---|---|
| User | "Can use the app only." [1] | Everyone who works with the app |
| Co-owner | "Can use, edit, and share the app but not delete or change owners." [1] | One or two backup makers who can fix the app when you are away |

Give co-owner rights sparingly, because a co-owner can share the app further. But add one backup co-owner, so the app does not depend on you alone.

### Share with groups, not names

Sharing works with Microsoft Entra security groups. Members inherit the app permission, new members get it when they join, and people who leave the group lose access through that group [1]. Microsoft's guidance is to "use a security group when sharing the app with over 100 users" [1].

Three details trip up beginners:

- **Owners are not members.** "If a user is an owner of the group, they must also assign themselves as a member of the group to inherit app permissions" [1].
- **No distribution lists.** In classic sharing "you can't share an app with a distribution group" [1].
- **Microsoft 365 groups need a switch.** A Microsoft 365 group works only after it is security enabled, and it can take a few minutes before it appears in the panel [1].

### Premium apps need licenses

If the app uses premium features, users need a Power Apps license. Microsoft's example: "If your app contains premium components, such as a map or address input, users must have a Power Apps license to use the app" [1]. The share panel has a **Request licenses** option, which sends a request to your admin. It does not work for security groups or distribution lists [1][3].

## What each data source needs

### SharePoint lists

Most first apps run on a SharePoint list (see [unit 8](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharepoint-list/)). Microsoft's training module states the rule: "users need the right permissions in both systems to complete actions and view the data" [8]. It continues: "you need to share the SharePoint site that the Power Apps application is using with the same people or group that you shared the app with" [8].

In practice:

- People who only read data can be **visitors** of the site.
- People who add or edit items need edit rights, usually as **members**.
- The app user signs in with their own account. The SharePoint connector does not lend your access to anyone.

That last point has a consequence many makers learn late. If a user can edit items in the app, the same user can edit the same items directly in the list in the browser. Hiding a button in the app does not take away the SharePoint permission. If some people must not see some items, the list needs item or folder permissions, a separate list, or a move to Dataverse. Unit 7 covers that choice in [Dataverse, lists or Teams](https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/).

### Excel files

An app on an Excel table in OneDrive or SharePoint needs the file shared with every user. Microsoft says: "If a shared app uses data to which not all users have access (such as an Excel workbook in a cloud-storage account), share the data" [2].

### Flows inside the app

If your app starts a flow, users "will be prompted to confirm or update any connections on which the flow relies" [2]. Plan for that first-run prompt and tell users to expect it.

### Custom connectors and gateways

A custom connector is shared with the app automatically, "but users must create their own connections to it" [2]. An on-premises data gateway and some connection types through it are shared automatically [2]. If you add a gateway later or change who the app is shared with, reshare the connections [2].

### Dataverse

Dataverse is where security gets real structure. The rest of this unit is about it.

## Dataverse security in four words

The video gives a mental model worth keeping. Every access decision in Dataverse follows four steps:

1. **Identity:** who is this user?
2. **Privilege:** what may they do with this kind of table?
3. **Scope:** how far does that privilege reach?
4. **Record:** does this specific row fall inside that reach?

The video adds that the scope step causes the most damage, because structure decides it, not a single setting.

Microsoft's own summary of how a user's access is built matches this. Effective access comes from three sources: "Directly assigned security roles", "Roles inherited through team memberships" and "Records shared with the user or with a team they belong to" [4]. All of it is cumulative, and "the user must have an appropriate Dataverse license" [4].

Before any of this, there is an outer wall: the environment. An admin can link a Microsoft Entra security group to an environment. Then "When you add users to the security group, you add them to the environment" and removing them disables them there [7]. This only controls who gets in. It does not assign roles: "Users can't access environments until they're assigned at least one security role for that environment" [7].

## Security roles: privileges and access levels

A security role is a bundle of privileges. Microsoft puts it in one sentence: "Dataverse uses security roles to group privileges. Assign security roles directly to users or to Dataverse teams" [4].

For each table, a role sets eight standard privileges [4]:

| Privilege | Plain meaning |
|---|---|
| Create | Add new rows |
| Read | See rows |
| Write | Change rows |
| Delete | Remove rows |
| Append | Attach this row to another one, for example a note to a case |
| Append To | Let other rows be attached to this one |
| Assign | Hand a row to a new owner |
| Share | Give another person or team access to one row |

Each privilege also has an access level. This is the "scope" from the video. For tables owned by users or teams, "Most privileges support user, business unit, parent-child business unit, and organization access levels" [4]:

| Access level | The user reaches |
|---|---|
| User | Rows they own, rows shared with them, rows owned by their teams |
| Business unit | All rows owned within their business unit |
| Parent: child business unit | Their business unit and every unit below it |
| Organization | Every row in the environment |

Some tables are owned by the organization instead of a user or team. For them "A privilege either applies to all records or doesn't apply" [4]. You choose the ownership type when you create a table, "and you can't change it later" [4]. If you create your first custom table and expect per-user privacy, pick **User or team** ownership. Unit 6 on [Dataverse for beginners](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/) shows where that choice appears.

### The roles you meet first

You rarely start from an empty role. Dataverse environments come with predefined roles. The ones a beginner meets:

| Role | What it is for |
|---|---|
| Basic User | Lets members "run the app and work with the records they own" when the app uses standard tables such as account or contact [3] |
| Environment Maker | "Can create new resources associated with an environment, including apps, connections, custom APIs, and flows", but "doesn't have privileges to access data in an environment" [5] |
| System Customizer | Needed in addition to Environment Maker for makers who create or change Dataverse tables [5] |
| System Administrator | Full administrative privileges in an environment with Dataverse [5] |

Predefined roles cannot be edited [5]. If your app uses your own tables, someone must give a role privileges on them. Microsoft is explicit: without that, "users can't work with the custom table's records in the app" [3]. The usual way is to copy Basic User and add your tables, or to create a small custom role for the app.

Note the Environment Maker line. Being allowed to build apps does not mean being allowed to read the data. That split is deliberate.

### Roles add up, they never subtract

This is the single rule that explains most surprises: "Security privileges are cumulative. A user receives the broadest access granted by all their roles and team memberships" [4]. You cannot build a "deny" role. If one role grants organization-wide Read on contacts, no second role can hide one contact. When someone sees too much, look for the role or team that grants it, then remove that grant.

## Business units: the boundaries

"Every Dataverse database has one root business unit" [4]. You can add child business units below it to split users and data into smaller boundaries. "Business units work with security roles to determine a user's access. They define security boundaries that help you manage users and data" [4].

Every user belongs to exactly one business unit. Records a user creates are owned, by default, by that user and their business unit [4]. Access does not flow sideways. In Microsoft's example, a user in Division A sees Division A's contacts and a user in Division B does not [4].

Three beginner rules:

- **Start with one business unit.** Many first projects never need more than the root.
- **Add a business unit only for a real data boundary.** Two subsidiaries that must not see each other's customers are a boundary. A department on the org chart is often not.
- **Do not copy the org chart.** Microsoft says the structure "can match your organizational hierarchy, but it doesn't have to" [4].

For people who need data from several business units, Dataverse supports a matrix model: you give the user a role from each business unit whose data they need, after an admin turns on **Record ownership across business units** [4]. That is a design topic for later. For now, know that it exists.

## Teams: roles for groups of people

Assigning roles person by person does not scale. Teams fix that. "Team members receive the privileges assigned to the team" [4].

| Team type | Plain meaning |
|---|---|
| Default team | One per business unit. It "always includes all users in the business unit" and you cannot add or remove members by hand [4] |
| Owner team | Can own records. "Every team member receives direct access to the team's records" [4] |
| Access team | Gives access to shared records, but does not own records or have roles [4] |
| Group team | A Dataverse team linked to a Microsoft Entra security group, used "to simplify role assignment" [4] |

For beginners the group team is the most useful. You create a security group in Entra, link it to a Dataverse team, and assign the role to the team. From then on, adding someone to the security group gives them the role [4]. Note the difference to the previous section. A security group on the environment lets people in. A group team gives them a role. You usually need both.

## Sharing single records: the exception

Dataverse also lets you share one row with one person or team. Microsoft is clear about when: sharing "handles exceptions that ownership and business unit models don't cover. It's less efficient and harder to troubleshoot than role-based access" [4]. Also: "Sharing with a team is more efficient than sharing separately with each user" [4].

If your team shares dozens of rows every week, the roles or business units do not fit the way people work. Fix the model instead of adding more shares.

## A filter in the app is not security

Many first apps "secure" data with a formula, for example a gallery that shows only rows where the region matches the user's region. It looks safe. It is not.

The user still has whatever the role allows. They can open the same table in another app, in Excel or through another tool, and Dataverse returns every row their role permits. The same holds for SharePoint: the list in the browser shows what the site permissions allow, no matter what your gallery filter does.

Use app filters for usability. Use roles, business units and ownership for security. If you need row filtering that roles cannot express, the m365.fm community post on [record-level security for canvas apps in Dataverse](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/) collects the options.

## Share a model-driven app

Model-driven apps run only on Dataverse, and their sharing is built on roles. Microsoft explains that "a security role contains privileges that define a set of actions that can be performed on tables within the app", so two users of the same app can have different access [3]. "All app users must be assigned one or more predefined or custom security roles. Or, security roles can be assigned to teams" [3].

Steps [3]:

1. In make.powerapps.com, select **Apps**, select **...** next to the app, then **Share**.
2. Either pick security roles from the drop-down list, or pick users or teams from the **People** list.
3. Select **Share**.
4. Sharing does not send an email. Open the app's **Details**, copy the **Web link** or the mobile QR code, and send it yourself [3].

The person who shares needs privileges "equal or greater" than the roles they assign, which in practice usually means System Administrator or System Customizer [3]. The user must also exist in the environment, not only in Microsoft 365 [3]. If you are a maker without those rights, prepare a list of who needs which role and hand it to your admin.

For canvas apps on Dataverse, the share panel offers **More security roles**, and the roles you pick are assigned when you share [1]. Two catches: you need System Administrator permissions to assign them, and "After a security role is assigned to a user or group, you can't unassign it when you share an app" [1]. Removal happens in the admin center. Role assignment through the share panel works for users and Entra security groups, not Microsoft 365 groups [1].

### Where admins assign roles

The admin path in the Power Platform admin center [6]:

1. **Manage** > **Environments**, select the environment.
2. **Settings** > **Users + permissions** > **Users**.
3. Select the user, then **Manage security roles**, tick the roles and **Save**.

Every user must have at least one role, directly or through a group team [6]. An assigner can never hand out a role with more privileges than their own [6]. In default environments, Basic User and Environment Maker are assigned automatically to users added to Dataverse [6].

## Worked example 1: a team request app on a SharePoint list

A facilities team of eight runs a canvas app on a SharePoint list called "Room requests". 120 employees should submit requests. Only the facilities team should approve them.

**What the maker did first:** shared the app with "Everyone in the company" as **User**. Result: employees opened the app and saw an error loading data. They had no access to the facilities SharePoint site.

**What works:**

1. Create two security groups: "Facilities team" and "Room requesters" (or reuse an all-staff group).
2. Share the app with both groups as **User**. Add one person from the facilities team as **Co-owner** [1].
3. On the SharePoint site, give "Facilities team" edit rights. Give "Room requesters" contribute rights to the request list only, through the list's permission settings, not to the whole site.
4. Know the limit: requesters can open the list in the browser and see other people's requests. The list setting **Item-level permissions** (**List settings** > **Advanced settings**, read and edit only items the user created) hides them. The facilities team then needs a permission level that overrides it, so test with a requester account. For stricter rules, move to Dataverse with a User-level Read role.

## Worked example 2: a Dataverse app for two regions

A sales operations team builds a model-driven app on a custom table "Opportunities lite". Sellers in North and South should see only their region. Sales managers should see both.

**Design:**

| Element | Setting |
|---|---|
| Business units | Root, with two child units: North and South |
| Table ownership | User or team, chosen when the table was created [4] |
| Role "Seller" | Read, Create, Write on Opportunities lite at **Business unit** level; no Delete |
| Role "Sales manager" | Read at **Parent: child business unit** level, assigned in the root unit |
| Teams | One Entra group team per business unit with the Seller role [4] |

**Result:** a seller in North sees all North opportunities, not South's. A manager placed in the root unit reaches both child units through the parent-child level. New sellers join the right security group and receive the role with no ticket.

**Test before go-live:** sign in as a test user from each group, or ask your admin to check the user's effective roles. Check that a seller cannot delete rows and cannot see the other region in a view that lists all rows.

## Troubleshooting: "They can open the app but see nothing"

Work through the layers from the outside in:

1. **Is the app shared with them?** Check **Share** or **Manage access** on the app [1]. If they are only an owner of the security group, add them as a member [1].
2. **Do they have a license?** Premium components need a Power Apps license, and Dataverse users need "an appropriate Dataverse license" [1][4].
3. **Can they enter the environment?** If a security group guards the environment, they must be a member of it [7].
4. **Do they have at least one security role?** Without one, the service does not allow access [6].
5. **Does the role cover your tables?** Custom tables need explicit privileges in a role [3].
6. **Is the access level wide enough?** A User-level Read shows only their own rows. A business unit level shows only their unit [4].
7. **For SharePoint or Excel:** is the site or file shared with them [2][8]?
8. **Connections:** did they accept the connection prompt for flows or custom connectors [2]?

And the reverse case, "they see too much": list every role and team the user has. Access adds up, so the widest grant wins [4].

## Common mistakes

- **Treating Share as a data permission.** It is a key to the front door only [1].
- **Sharing with dozens of individual names.** Use security groups; above 100 users Microsoft recommends it [1].
- **Using filters as security.** Formulas shape the screen, not the data permissions.
- **Giving everyone System Customizer "so it works".** It lets people change tables. Build a small role instead.
- **Creating a "deny" role.** Roles cannot subtract access [4].
- **Business units that copy the org chart.** Use them only for real data boundaries [4].
- **Sharing hundreds of records one by one.** Sharing is for exceptions [4].
- **SQL apps with a shared SQL login.** The connection is implicitly shared, so everyone uses your access [2].

## Limits and licensing (as of December 2026)

- **Security groups on environments** cannot be used on default and developer environments [7].
- **Role assignment from the canvas share panel** needs System Administrator rights and cannot remove roles later [1].
- **Microsoft 365 groups** must be security enabled before you can share with them [1].
- **Table ownership type** cannot be changed after the table is created [4].
- **Filtered record ownership** (row access by column value) is a preview feature as of December 2026 [4].
- **Licensing:** apps with premium components need a Power Apps license for every user, and Dataverse users need an appropriate Dataverse license [1][3][4]. Power Apps Premium lists at $20 per user per month today and rises to $22 on January 1, 2027; existing subscriptions keep their price until the end of their term [9].

## FAQ

### Why can't users see data in my shared Power App?

Because sharing the app does not share the data. Users need their own permission on the data source: access to the SharePoint site or Excel file, or a Dataverse security role with Read on the tables your app uses [1][2][8].

### What is the difference between User and Co-owner in Power Apps?

A User "can use the app only". A Co-owner "can use, edit, and share the app but not delete or change owners" [1]. Give co-owner to one or two backup makers.

### Do I need to share the SharePoint list separately?

Yes. Microsoft says you need to share the SharePoint site the app uses "with the same people or group that you shared the app with" [8]. Members can edit; visitors can read.

### What security role do I need for a Power App on Dataverse?

At least one role that grants privileges on every table the app uses. Basic User works for standard tables such as account and contact. Custom tables need a role with explicit privileges [3].

### What is a business unit in Dataverse?

A security boundary. Every database has one root business unit, every user belongs to exactly one unit, and access levels such as "business unit" or "parent: child business unit" are measured against it [4].

### Can a security role hide records from a user?

No. Access is cumulative, and a user gets the broadest access from all roles and teams [4]. Remove the role or team that grants too much instead.

## Conclusion and next steps

Sharing permissions in Power Apps come down to two doors. The **Share** button controls who can open the app. The data source controls what they see. For SharePoint and Excel that means sharing the site or file. For Dataverse it means security roles with the right access level, business units as boundaries, teams to assign roles to groups, and record sharing only for exceptions.

Next steps:

1. Open one app you have shared and list every data source it uses. Check that each one is shared with the same group.
2. Replace individual names in **Manage access** with a security group.
3. Add a backup co-owner.
4. If you use Dataverse, write down which role each group needs and at which access level, then ask your admin to set it up through group teams.

The next unit, [Flows that keep working](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/), turns to Power Automate: how to notice failed flows early and keep the run history you need. To revisit the data side, go back to [Dataverse for beginners](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/) or see all units on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Share a canvas app with your organization (last updated September 17, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/share-app (S)
2. Share resources used by canvas apps (last updated July 8, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/powerapps/maker/canvas-apps/share-app-resources (S)
3. Share a model-driven app (last updated August 12, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/model-driven-apps/share-model-driven-app (S)
4. Security concepts in Microsoft Dataverse (last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/wp-security-cds (S)
5. Configure user security to resources in an environment (last updated September 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/database-security (S)
6. Assign a security role to a user (last updated December 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/assign-security-roles (S)
7. Control user access to environments with security groups and licenses (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/control-user-access (S)
8. Share, publish, govern, and secure Power Apps and SharePoint (training unit, updated March 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/get-started-power-apps-sharepoint/share-publish (S)
9. Power Apps Premium price update (September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 9 "Who sees which data". Video: UNSjglOuzeE (German transcript reviewed; no entry in `data/video_seo/en.json.gz`). It opens with a sponsor segment for an Exchange migration tool (not used). Its four-step model (identity, privilege, scope, record) and "opening the app is the easy part" are used in the text. No outdated statements found in the reviewed part.
- Boundaries: unit 7 (where data lives) and unit 8 (SharePoint list apps) are linked, not repeated; DLP is unit 18. Column-level security, hierarchy security and matrix access are only named; the sister course covers them in depth (not linked, not live).
- Not from a source: the two-doors analogy, the "Room requests" and "Opportunities lite" examples (illustrative), the troubleshooting order (our sequence built from [1][3][4][6][7]), and the beginner rules for business units except the quoted sentence.
- Not used: the assign-security-roles page says "custom security roles are not supported for canvas apps" [6]; the context is unclear (likely app-level roles), so it is left out. The model-driven page says Environment Maker users need no license for model-driven apps [3]; left out as confusing for beginners.
- Volatile: prices [9], preview status of filtered record ownership [4], share panel UI [1][3].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the German transcript of UNSjglOuzeE and the sources above, all opened today.
- Internal links checked: course page (2x), units 6, 7, 8, 10 (slug list); community post canvas-apps-record-level-security-dataverse-beyond-roles (approved, publish true in imports/blog/en); entity mirko-peters.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4531.
- Open: none.

### Round A: fact check 2026-12-04

- Fallback: the shared WebFetch budget was used up (rate limit on the first fetch), so Learn sources were read via curl from the MicrosoftDocs source files on raw.githubusercontent.com (power-automate-docs, powerapps-docs, power-platform).
- Confirmed against source files: security groups cannot be assigned to default and developer environments [7]; filtered record ownership is preview [4]; Basic User and Environment Maker assigned automatically in default environments [6]; Power Apps Premium $20 to $22 from January 1, 2027 [9], consistent with units 1 and 12.
- No corrections needed.
- Word count (H1 to end of conclusion): 4531.
- Open: none.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer and key takeaways answer "shared app, no data" before the first H2. Main keyword added to the first H2. Meta title and description within limits; character counts corrected (58, 150).
- Expert: worked example 1 now names the SharePoint list setting **Item-level permissions** (requesters read and edit only their own items) and notes that the approving team needs a permission level that overrides it.
- Links: course page 2x, previous unit 8 and next unit 10 correct; FAQ 6 questions.
- Word count (H1 to end of conclusion): 4558.
- Open: none.
