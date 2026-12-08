# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Row-Level Security: Roles, DAX and Testing (51 characters) |
| Meta description | Set up row-level security in Power BI Desktop: roles, static and dynamic DAX filters, member assignment, testing, and what RLS changes in your reports. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/` |
| Main keyword | Power BI row-level security |
| Search intent | Practical how-to: "I build reports in Power BI Desktop. How do I set up row-level security so each person sees only their rows, how do I test it, and what does it change in my report?" Audience: report authors and semantic model owners who publish to the Power BI service |
| Secondary keywords | Power BI RLS, dynamic RLS USERPRINCIPALNAME, Power BI manage roles, Power BI view as role, test as role Power BI, RLS workspace viewer, RLS user mapping table, RLS subscriptions, RLS publish to web |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,543 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Power BI row-level security roles Desktop manage roles test as role". Page one shows the Microsoft Learn page "Row-level security (RLS) with Power BI" (several URLs that now redirect to the Fabric documentation), the RLS guidance page for Power BI Desktop, the Microsoft Learn training unit "Test security and manage roles", the Power BI Report Server RLS page and many Fabric Community forum threads.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Row-level security (RLS) with Power BI" (May 13, 2026) | complete workflow, DAX patterns, B2B, service principal and Test as role limits | reference style; says little about how RLS changes report design, subscriptions, totals or sharing choices |
| learn.microsoft.com RLS guidance for Power BI Desktop (December 30, 2024) | role design, partial RLS pattern, validation advice | no step-by-step setup, no mention of web role editing |
| Training unit and community threads | short practical steps | single fixes, no checklist, often outdated (Azure AD, old menus) |

**Gaps this article fills:** The top results explain how to create a role. They don't answer the report author's follow-up questions: who will still see everything, why a user gets an empty report, why a "% of total" measure suddenly shows 100 percent, what a subscription email shows, and how to prove the setup works before you share it. This article walks through setup in Power BI Desktop and the service, dynamic RLS with a mapping table, the report design side effects, a test routine and a worked example. RLS in warehouses, OneLake security and Direct Lake is covered in the Fabric course and only linked here.

---

# Power BI Row-Level Security: Roles, DAX Filters and Testing for Report Authors

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Power BI row-level security (RLS) filters the rows of a semantic model per user, so one report shows each person only their slice of the data [1]. You define roles with DAX filter expressions in Power BI Desktop (or while editing the model in the service), publish, and add people or groups to each role in the service [1][3]. RLS only filters users with the Viewer role or with access through an app or sharing. Workspace Admins, Members and Contributors always see all rows [1][4].

> **Key takeaways**
> - Three parts make RLS work: a role, a DAX filter that returns TRUE or FALSE for each row, and the members of the role [1].
> - You write rules in Desktop and assign people in the service. You can't assign members in Desktop [1].
> - Dynamic RLS with USERPRINCIPALNAME() and a user mapping table is the most common pattern. Use USERPRINCIPALNAME(), because USERNAME() returns DOMAIN\user in Desktop [1].
> - Roles are additive. A user in two roles sees the rows of both [1][2].
> - RLS changes your report: totals shrink, "% of all" measures need a summary table, subscription images show the subscription owner's data, and Publish to web is not available [2][6][7].
> - Test with View as in Desktop and Test as role in the service, then sign in with a real test account. The built-in tests run under your identity [1][2].

> **About this unit:** This is unit 15 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [Power BI licensing with Pro, Premium and Fabric](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/). The next unit covers [PBIP and Git for Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/).

## What row-level security does in a report

The first video of this unit, "Power BI Row-Level Security: How to Protect Your Data", uses a good picture: RLS works less like a locked door and more like a pair of glasses. Everyone opens the same report. The charts, buttons and layout stay the same. The glasses decide which rows reach the page.

Technically, each rule is a test that Power BI runs for every row of a table. Microsoft's wording: "A DAX filter evaluates TRUE/FALSE for each row. Only rows that return TRUE are visible. Everything else is completely removed" [1]. Removed means removed. A slicer can't bring the rows back, a drill-down can't reveal them, and totals are calculated without them. For the person in front of the screen, the filtered rows don't exist.

That has three consequences you should know before you write the first rule:

- **RLS filters rows, not columns.** If a user can see a row, they see every column in it, including salary or margin. Hiding tables or columns needs object-level security (OLS) [1][5].
- **RLS can't show a total while hiding the details.** Microsoft states that "users can always see either the details or the summarized data" [1]. If you need a company-wide benchmark next to a regional view, you need a design pattern, which we cover below.
- **RLS lives in the semantic model, not in the report.** Every report built on the model inherits the rules.

The alternative to RLS is one copy of the report per audience. Microsoft's guidance says that with only a few simple static rules, publishing separate semantic models can be the better choice. It gives better query performance and allows features like Publish to web, at the cost of more workspaces and duplicated content [2]. RLS pays off when one model serves many audiences.

## The three building blocks: role, filter, membership

The video breaks RLS into three parts, and they map directly to the product [1]:

| Building block | What it is | Where you manage it |
|---|---|---|
| Role | A named set of rules, for example "Sales West" or "Region Manager" | Power BI Desktop, or the service when editing the model |
| Filter | A DAX expression per table that returns TRUE or FALSE for each row | Same place as the role |
| Membership | The people and groups assigned to the role | Power BI service only |

The split between Desktop and the service confuses many first-time authors. Desktop is where you write rules. The service is where you put people into roles. The rules travel with the model when you publish, so security is active as soon as the model lands in the service [1].

One naming trap: an RLS role lives inside the model and filters data, while a workspace role (Admin, Member, Contributor, Viewer) decides who can edit items. The workspace role wins, as shown below.

## Step by step: create roles in Power BI Desktop

The path as of December 2026 [1]:

1. Open the report in Power BI Desktop and select **Modeling** > **Manage roles**.
2. Select **New** and enter a name. Names can't contain a comma. Pick names that a colleague understands in a year, such as "Region Manager" instead of "Role1".
3. Under **Select tables**, choose the table to filter, for example `Region`.
4. Under **Filter data**, build the rule. The default editor offers drop-downs for simple conditions, such as `Region` equals `West`.
5. For rules that use functions such as USERPRINCIPALNAME(), select **Switch to DAX editor**. Validate with the check mark, or revert with the X.
6. Select **Save**.

Details from the documentation that save time [1]:

- In the DAX editor, separate function arguments with commas, even if your Desktop runs in a German or French locale.
- If you switch from the DAX editor back to the default editor, Power BI warns that information may be lost. Select **Cancel** to keep a DAX-only rule.
- Filters travel along relationships in a single direction by default. For some designs you can enable **Apply security filter in both directions** on a relationship. Microsoft warns that "enabling bi-directional security filtering can negatively impact query performance", and only one relationship of a table can use it [1].

You can also define roles in the browser. With write permission on the semantic model, open it in the service, switch to **Editing mode** and select **Manage roles** in the ribbon. The default editor and the DAX editor work the same way, and an **Assign** button lets you add members in the same dialog [3]. That is handy for a quick fix. For anything you want to track in version control, keep the role in Desktop or in the project files, which the [next unit on PBIP and Git](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/) covers.

### Check performance while you build

Every query now carries the extra filter. The video calls the effect "rarely dramatic, but real". Microsoft's guidance gives the method: record query durations with Performance Analyzer without RLS, then enforce a role with **View as** and compare [2]. Two design rules from the same page help most [2]:

- Put RLS filters on **dimension tables**, not fact tables. The filter then flows from the small dimension to the large fact table.
- Avoid LOOKUPVALUE in rules when a relationship can do the same job. RLS filters only propagate through active relationships.

## Static vs dynamic RLS

### Static rules

A static rule hardcodes a value:

```dax
[Region] = "West"
```

It is fast to build and easy to read [1]. The cost is maintenance. Each region needs its own role and its own member list. A new region, a reorganization or a new team means another role. The video's example is 100 sales reps: with static roles, the work grows over your head.

### Dynamic rules with a user mapping table

Dynamic RLS uses one role whose filter depends on who is signed in. Microsoft calls it "the most common approach" [1]. You add a small security table to the model, for example from a SharePoint list, an Excel file or a database table:

| UserUPN | RegionKey |
|---|---|
| anna.berg@contoso.com | 1 |
| luis.ortega@contoso.com | 2 |
| luis.ortega@contoso.com | 3 |

Relate `UserRegion[RegionKey]` to `Region[RegionKey]`, keep `Region` related to the `Sales` fact table, and add one role with this filter on the mapping table:

```dax
[UserUPN] = USERPRINCIPALNAME()
```

When Luis signs in, the mapping table keeps his two rows. For the filter to reach `Region` and `Sales`, the relationship from the mapping table to `Region` must filter in that direction, which is where **Apply security filter in both directions** comes in [1]. If you want to avoid the bidirectional setting, put the rule on the `Region` dimension instead:

```dax
'Region'[RegionKey]
    IN CALCULATETABLE (
        VALUES ( UserRegion[RegionKey] ),
        UserRegion[UserUPN] = USERPRINCIPALNAME ()
    )
```

The pay-off, in the video's words: a new sales rep means one new row in the table. No new role, no new assignment. That is why most teams end up here.

### USERNAME() or USERPRINCIPALNAME()

The video warns that a rule that works on your laptop can fail for everyone else after publishing. The documentation explains why. In Power BI Desktop, USERNAME() returns `DOMAIN\User` and USERPRINCIPALNAME() returns `user@contoso.com`. In the service, both return the user principal name (UPN) [1]. A mapping table filled with `CONTOSO\abe` values matches in Desktop and returns nothing in the service. Store UPNs and use USERPRINCIPALNAME().

Two more identity details [1]:

- The UPN is the sign-in name, "not necessarily their email address". People with aliases or a name change can have a mail address that differs from the UPN. Fill the mapping table from the UPN.
- External B2B guests can come back as `user@partner.com` or in the `#EXT#` format. Microsoft's advice is to show the value in a card visual, let the guest open the report and store exactly that value.

### Write rules that fail closed

Microsoft's guidance asks you to test for "expected *and unexpected* values" and to make sure that "accidental or malicious values result in filters that return no rows" [2]. A rule like "if the user is a worker, show internal rows, otherwise show everything" grants full access to anyone who doesn't match. Write the last branch as FALSE() instead of TRUE() [2]. The same idea applies to mapping tables: a user with no row should see nothing, not everything.

### Calculated columns don't know the viewer

The Fabric-oriented second video of this unit, "Row Level Security in Power BI and Fabric: DAX and Roles", warns against calculated columns as a security mechanism. A calculated column is computed at refresh and stored, so it can't know who is looking at the report (see [unit 9 on calculated columns vs measures](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/)). A column can hold an attribute the rule filters on, such as a region key. The identity check belongs in the role's filter expression.

## Publish and assign members in the service

After you publish, the roles exist but have no members. To assign people [1]:

1. Open the workspace, hover over the semantic model and select **More options** (...) > **Security**.
2. Select a role and type a name or email address. Add as many people or groups as needed. The count appears in parentheses after the role name.
3. Select **Save**.

You need at least the Contributor role in the workspace to see the Security option; depending on the scenario, ownership or Build permission on the model may also be required [1]. Microsoft's guidance adds that only semantic model owners or workspace admins can add members to roles, and recommends mapping security groups to roles whenever possible [2].

Not every group type works [1]:

| Member type | Works in an RLS role? |
|---|---|
| Individual user, including external users | Yes |
| Microsoft Entra security group | Yes |
| Distribution group, mail-enabled group | Yes |
| Microsoft 365 group | No |
| Groups created in Power BI | No |
| Service principal | No, RLS isn't applied when a service principal is the final identity |

Entra groups with guest members may not work as expected. Microsoft's workaround is to add guests directly by email or use dynamic RLS [1].

**Changed a rule? Publish again.** Rules are stored in the model. A rule you fix in Desktop stays on your machine until you publish. The video lists this as the second most common mistake: an hour spent debugging a rule that never reached the service.

## Who RLS filters and who sees everything

This is the most important section of this unit. "RLS only restricts data access for users with Viewer permissions. It doesn't apply to workspace Admin, Member, or Contributor roles" [1]. Those roles have edit rights on the model, so the rules don't apply to them.

| How the user gets access | Filtered by RLS? |
|---|---|
| Workspace Viewer | Yes [1] |
| Viewer with Build permission, for example for Analyze in Excel | Yes [1] |
| Org app audience | Yes [4] |
| Direct sharing of the report | Yes [4] |
| Workspace Contributor, Member or Admin | No [1] |
| App or service using a service principal | No, pass an effective identity in the embed token [1] |

Microsoft's workspace roles page gives the practical rule: "Use the Viewer role to enforce row-level security (RLS) for users who browse content in a workspace. You can also enforce RLS without giving access to the workspace, publish an app and distribute it to those users, or use sharing to distribute content" [4].

The video's example: a manager gets Contributor "so he can see the workspace". From that moment he sees the whole table. Before you debug a rule, check the workspace role.

Viewers who need to build their own reports or use Analyze in Excel can get Build permission on the model and stay filtered [1][4]. The [licensing unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/) explains which license each of these viewers needs. RLS itself doesn't change the licensing.

The opposite symptom, an empty report, has its own rule: "Users not in any RLS role typically see no data (empty results)" [1]. Once a model has roles, a Viewer without a role sees nothing. An empty page usually means a missing or wrong assignment or a UPN that doesn't match the mapping table, not a broken report.

## What RLS changes in your report design

RLS is not only a security setting. It changes what your measures return, and authors who don't plan for it ship confusing reports.

**Totals are filtered totals.** A regional manager's "Total sales" card shows the total of their region. That is correct, but label it so nobody reads it as the company total.

**"% of all regions" breaks.** A measure like `DIVIDE([Sales], CALCULATE([Sales], ALL(Region)))` returns 100 percent for a user who can only see one region, because ALL can't remove the security filter. Microsoft's pattern for this is a summary table that RLS doesn't filter [2]:

```dax
SalesRevenueSummary =
SUMMARIZECOLUMNS (
    Sales[OrderDate],
    "RevenueAllRegion", SUM ( Sales[Revenue] )
)
```

A measure then divides the user's revenue by the unfiltered summary. Microsoft calls this partial RLS and adds a caution: "Take care to avoid disclosing sensitive facts" [2]. Keep summary tables at a level of detail that is safe for everyone.

**Missing rows look like errors.** When a visual refers to a row the user can't see, Power BI can show the same message as for a deleted or nonexistent field, so the report looks broken [1]. Add a short note on the landing page, such as "You see data for your region only", to cut support tickets.

**Dashboards and tiles.** Test as role doesn't render dashboards. You're redirected to the report published from Desktop [1]. Check pinned tiles with a real test account.

**Subscriptions send the owner's view.** For reports and dashboards on an RLS model, the static image in the subscription email "displays data *based on the owner of the subscription*". Power BI shows a warning icon next to the recipients, but "users often scroll past the warning message" [7]. If you subscribe a group of regional managers, they all receive your view in the email. The report opened from the email is filtered per user [7]. Let users subscribe themselves instead.

**Publish to web is not available.** Publish to web isn't available for reports "relying on row-level security to secure data", and the status table lists it as not supported [6]. The first video says that Publish to web removes security completely. That is misleading: Power BI blocks the combination. The lesson is still valid. Public embed codes have no security, so never work around the block with a copy of the model without RLS.

**Columns stay visible.** To hide a column such as salary, use OLS, defined in roles with TMDL view or Tabular Editor. Visuals that use a hidden column show a "field can't be found" message, so plan separate pages for those audiences [5].

## Test RLS before anyone else does

Testing has three levels. Use all three for anything sensitive.

**1. View as in Desktop.** Select **Modeling** > **View as** and pick a role. Microsoft recommends testing each role this way and using the same mode with Performance Analyzer [2].

**2. Test as role in the service.** On the semantic model's **Security** page, select **More options** (...) next to a role > **Test as role**. Use **Now viewing as** to test another role, a combination of roles or a specific person, and **Back to Row-Level Security** to return [1].

Know the limits of Test as role as of December 2026 [1]:

- It doesn't work for DirectQuery with single sign-on (SSO). The first video says "live connection with SSO", but the documentation names DirectQuery with SSO.
- It doesn't work for paginated reports and only shows reports in the model's workspace.
- It can't validate Q&A visuals, Quick insights or Copilot.
- For dynamic RLS it uses your own identity, so you can't see what a specific guest or service principal would see.

**3. A real test account.** Both videos insist on this, and the limits above explain why. Keep at least two Viewer-level test users with known rows in the mapping table, plus one guest account if you share externally. Sign in in a private browser window and compare the numbers with an expected value.

A small helper makes all three levels faster. Microsoft's guidance suggests a "Who Am I" measure in a card [2]:

```dax
Who Am I = USERPRINCIPALNAME()
```

Put it on a hidden test page. When someone reports an empty report, compare that value with the mapping table character by character. A trailing space or an old address breaks the match, as the video points out.

## Worked example: one sales report for 40 regional managers

*Illustrative example.* **Situation.** A wholesaler has one sales report on a star-schema model with `Sales`, `Region`, `Product` and `Date`. Forty regional managers must see only their regions. Four sales directors see everything. The finance team wants each manager's share of company revenue on the overview page. The BI team of three builds and maintains the model.

**Design decisions.**

| Decision | Choice | Why |
|---|---|---|
| Static or dynamic | Dynamic, one role "Region Manager" with a `UserRegion` mapping table | 40 static roles would be unmaintainable [1] |
| Directors | Second role "All Regions" with the filter `TRUE()` on `Region` | Roles are additive, so directors don't need mapping rows [1][2] |
| Mapping table source | SharePoint list owned by sales operations, loaded with Power Query | Business owns the list, BI owns the rule |
| Members | Entra security groups "PBI-RegionManagers" and "PBI-SalesDirectors" | Groups instead of single users [2] |
| Distribution | Org app, audience = both groups; BI team stays Member in the workspace | App users are filtered, the BI team is not [1][4] |
| Share of company | `SalesSummary` table by month without RLS and a measure `[Sales] / [Company Sales]` | Partial RLS pattern [2] |
| Subscriptions | Managers subscribe themselves; no group subscriptions | Images show the owner's data [7] |

**Build steps.**

1. Load the SharePoint list as `UserRegion`, keep `UserUPN` and `RegionKey`, trim spaces and lowercase the UPN in Power Query.
2. Relate `UserRegion[RegionKey]` to `Region[RegionKey]`. Hide `UserRegion` from report view.
3. In **Manage roles**, create "Region Manager" with the IN filter on `Region` shown earlier, and "All Regions" with `TRUE()` on `Region`.
4. Add the `Who Am I` measure on a hidden test page.
5. Use **View as** with both roles and compare Performance Analyzer timings with and without RLS [2].
6. Publish, assign the two groups in **Security**, and run **Test as role** for both roles [1].
7. Sign in with two test accounts that are in the mapping table and one that is not. The last one must see an empty report.

**What the team documents.** Who owns the mapping list, who may add rows, and a monthly check that leavers are removed. The second video spends a long section on "shadow assignments": people change teams and keep old group memberships. No Power BI feature fixes that. A short review does:

| Check | How often |
|---|---|
| Members of each RLS group | Quarterly, in the Microsoft Entra admin center |
| Mapping rows for leavers and movers | Monthly or with every HR change |
| Workspace members with Contributor or higher | Monthly, in **Manage access** |
| Test accounts still see the expected numbers | After every publish |

## Common mistakes

The first video's classic mistakes, plus a few more. Each looks like a bug until you know the cause.

| Mistake | What happens | Fix |
|---|---|---|
| Consumer has Contributor or higher in the workspace | Sees all rows | Viewer role, app or sharing [1][4] |
| Rule changed in Desktop but not published | Service still applies the old rule | Publish after every rule change |
| UPN in the mapping table doesn't match | Empty report | Compare with the Who Am I card; store the UPN [1][2] |
| One role per person | Unmaintainable role list | Dynamic RLS with a mapping table and groups [1][2] |
| Believing RLS protects exports and source files | Data leaks through a shared Excel export or the source file | RLS protects the model only; classify and protect exports separately |
| Only built-in tests | Guest or edge cases fail in production | Real test accounts [1] |
| Group subscription on an RLS report | Recipients see the owner's data in the email | Self-subscriptions [7] |

## Limits and licensing (as of December 2026)

- RLS works on models built in Power BI Desktop. For live connections to Analysis Services or Azure Analysis Services, security is defined in that model, and the Security option doesn't show up in Power BI [1].
- Role membership is managed in the service. Service principals can't be role members [1].
- With RLS enabled, measures using USERELATIONSHIP() may cause unexpected errors; Microsoft suggests redesigning the DAX [1].
- If you define roles in the service, Microsoft's FAQ says to re-create them in Power BI Desktop as well, or visuals won't render properly [1].
- Test as role: no DirectQuery with SSO, no paginated reports, no Q&A, Quick insights or Copilot validation [1].
- Publish to web is not available for RLS reports [6].
- OLS isn't supported with Quick insights, Smart narrative or the Excel Data Types gallery [5].
- RLS has no license of its own. Viewing shared content needs the usual Power BI licenses or capacity, which the [licensing unit](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/) covers.
- In Microsoft Fabric, the same semantic model RLS works for Direct Lake models, but warehouses and OneLake have their own RLS layers. The Fabric course article on [row-level security in Microsoft Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/) explains when model RLS is not enough.

## FAQ

### How do I set up row-level security in Power BI?

Create roles with DAX filters in Power BI Desktop under **Modeling** > **Manage roles**, publish the model, then add users or groups to each role under **More options** > **Security** on the semantic model in the service. Validate with **Test as role** [1].

### Why can a user still see all data with RLS?

Most often because they are Admin, Member or Contributor in the workspace. RLS only filters Viewers and users with access through apps or sharing [1][4]. Also check whether they are in a second role that grants more rows, since roles are additive [1].

### Why does a user see an empty report with RLS?

They are in no role, or their UPN doesn't match the mapping table. Users not in any role typically see no data [1]. Show USERPRINCIPALNAME() in a card and compare the value with the table [2].

### What is the difference between static and dynamic RLS?

Static RLS hardcodes values such as `[Region] = "West"`, one role per audience. Dynamic RLS uses one role with USERPRINCIPALNAME() and a mapping table, so new users only need a new row [1].

### Can I assign RLS roles in Power BI Desktop?

No. Desktop only defines roles and rules. Members are assigned in the Power BI service, either on the Security page or with **Assign** when you edit the model on the web [1][3].

### Does RLS work with email subscriptions?

The report you open from the email is filtered for you, but the image in the email shows the data of the subscription owner [7]. Avoid subscribing groups to RLS reports.

### Can row-level security hide columns in Power BI?

No. RLS filters rows. Use object-level security, defined in roles with TMDL view or Tabular Editor [1][5].

### Can I publish an RLS report to the web?

No. Publish to web is not available for reports that rely on RLS [6].

## Conclusion and next steps

Row-level security in Power BI is simple to switch on and easy to get wrong. The rules are a few lines of DAX. The work is in the system around them: dynamic rules with a clean mapping table, groups instead of single users, the Viewer role for consumers, report designs that expect filtered totals, and tests with real accounts. Get those right and one report can serve dozens of audiences without a single copy.

Next steps:

1. List who opens your most sensitive report and check their workspace roles.
2. Replace any USERNAME() rule and any per-person role with a dynamic role and a mapping table.
3. Add the Who Am I card and two real test accounts to your release routine.
4. Review subscriptions on RLS reports and remove group subscriptions.
5. Continue with [unit 16: PBIP and Git](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/), where roles become text files you can review. For the model basics behind the filters, revisit [unit 7 on relationships](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/) and [unit 6 on the star schema](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/).

All units and the final test are on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/). Short definitions: [row-level security](https://www.m365.fm/entity/row-level-security/), [object-level security](https://www.m365.fm/entity/object-level-security/), [semantic model](https://www.m365.fm/entity/semantic-model/), [Power BI org apps](https://www.m365.fm/entity/power-bi-org-apps/), [Performance Analyzer](https://www.m365.fm/entity/power-bi-performance-analyzer/) and [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Row-level security (RLS) with Power BI (last updated May 13, 2026; Power BI URLs redirect to the Fabric documentation). Microsoft Learn. https://learn.microsoft.com/fabric/security/service-admin-row-level-security (S)
2. Row-level security (RLS) guidance in Power BI Desktop (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/rls-guidance (S)
3. Edit semantic models in the Power BI service (last updated August 14, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/service-edit-data-models (S)
4. Roles in workspaces in Power BI (last updated February 24, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/collaborate-share/service-roles-new-workspaces (S)
5. Object-level security (OLS) with Power BI (last updated July 1, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/security/service-admin-object-level-security (S)
6. Publish to web from Power BI (last updated November 20, 2025). Microsoft Learn. https://learn.microsoft.com/power-bi/collaborate-share/service-publish-to-web (S)
7. Email subscriptions for reports and dashboards in the Power BI service (last updated October 9, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/collaborate-share/end-user-subscribe (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training unit "Test security and manage roles", Microsoft Learn "Row-level security (RLS) in Power BI Report Server", Fabric Community threads on View as role and static RLS.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 15 "Row-level security" ("Roles and DAX filters that limit what users see"). Videos: dVrVQc5KUg8 "Power BI Row-Level Security: How to Protect Your Data" (14:09; German transcript read in full) and oa4q2dfdQaU "Row Level Security in Power BI and Fabric: DAX and Roles" (22:38; English summary and chapters read; the transcript was already reviewed for the Fabric course article).
- Video statements checked: workspace roles override RLS (confirmed [1]); no member assignment in Desktop (confirmed [1]); Microsoft 365 groups not supported (confirmed [1]); roles additive with the payroll example (confirmed [2]); RLS can't show a summary while hiding details (confirmed [1]); missing rows look like a broken field (confirmed [1]); live connection security lives in the external model (confirmed [1]); separate models as an alternative (confirmed [2]). Corrected in text: "Publish to web removes security completely" (Power BI blocks Publish to web for RLS reports [6]); "Test as role doesn't work for live connection with SSO" (documentation says DirectQuery with SSO [1]). The second video says "Azure AD"; the article uses Microsoft Entra ID. The opening ad for an M365 conference in January 2027 is not used.
- Boundaries: warehouse RLS, OneLake security and Direct Lake fallback are in the Fabric article fabric-row-level-security (linked once in limits, not repeated). Licensing in unit 14, relationships in unit 7, star schema in unit 6, calculated columns in unit 9, PBIP and TMDL roles in unit 16 (linked).
- Facts kept consistent with fabric-row-level-security: same source page and date for [1] (May 13, 2026) and for the OLS page [5] (July 1, 2026; corrected in the Fabric article in Round A).
- Our recommendations, not from a source: the worked example (illustrative), the "All Regions" role design, the review table and frequencies, the landing page note, self-subscriptions instead of group subscriptions, lowercase and trim in Power Query.
- Volatile: Test as role limits, web modeling role editor, subscription behavior. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of dVrVQc5KUg8, the English summary and chapters of oa4q2dfdQaU, the overlapping Fabric article and 7 sources opened today (all Microsoft Learn).
- Internal links: course page (3x), units 14 (previous), 16 (next), 6, 7, 9 (slugs from `artikel-slugs.txt`, written in parallel); Fabric course article fabric-row-level-security; entities row-level-security, object-level-security, semantic-model, power-bi-org-apps, power-bi-performance-analyzer, entra-id, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4541.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked on 2026-12-08: RLS page [1] (Viewer-only filtering, empty results without a role, Contributor sees Security, member types, Test as role limits, USERELATIONSHIP, FAQ on service roles, USERNAME vs USERPRINCIPALNAME, last updated May 13, 2026), OLS page [5] (TMDL view or Tabular Editor, Quick insights, Smart narrative, Excel Data Types gallery). All confirmed; no text changes.
- OLS date: the page footer shows "Last updated on 2026-07-01"; June 30, 2026 is only its ms.date. Source [5] stays July 1, 2026. The Fabric article fabric-row-level-security was corrected to July 1, 2026 (source 15) and copied to einheiten/.
- Word count (`wc -w`, H1 to end of conclusion): 4,541.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Added "Illustrative example." label to the worked example (consistent with other units).
- Content: no factual changes needed; report-design side effects (filtered totals, partial RLS, subscriptions, Publish to web) and the access matrix answer the intent and are not in fabric-row-level-security.
- Keyword cannibalization (open, other file): fabric-row-level-security lists "Power BI RLS roles", "dynamic RLS USERPRINCIPALNAME", "Test as role" and "RLS workspace Viewer" as secondary keywords. These Power BI author queries belong to this unit; suggest removing them from the Fabric article.
- Checked: short answer answers the main keyword before the first H2; meta title and description lengths; keyword in H1, intro and H2s; FAQ phrased as real searches; course page linked 2 times; previous and next unit links correct per artikel-slugs.txt; no em dashes, exam codes, certification names or YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,543.
