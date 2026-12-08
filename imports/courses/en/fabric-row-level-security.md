# SEO metadata

| Field | Value |
|---|---|
| Meta title | Row-Level Security in Microsoft Fabric: Where RLS Belongs (57 characters) |
| Meta description | Semantic model, warehouse or OneLake RLS? How each layer works in Fabric, how Direct Lake reacts, dynamic RLS with DAX, and how to test it properly. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/` |
| Main keyword | row-level security in Microsoft Fabric |
| Search intent | Practical and decision-oriented: "We use Power BI and Fabric. Where do I define row-level security so that every user sees only their rows, in reports, in the warehouse and in notebooks, and how do I prove it works?" Audience: Fabric and Power BI developers, data engineers and workspace admins |
| Secondary keywords | Fabric RLS, Power BI RLS roles, dynamic RLS USERPRINCIPALNAME, OneLake security row-level security, Fabric warehouse row-level security, Direct Lake RLS, DirectQuery fallback RLS, Test as role, RLS workspace Viewer |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,579 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "row-level security Microsoft Fabric Power BI semantic model". Page one shows the Microsoft Learn page "Row-level security (RLS) with Power BI" (now in the Fabric documentation), the Power BI Desktop RLS guidance, a Microsoft Learn training module on semantic model security, a Fabric IQ planning page and Fabric Community blog posts.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Row-level security (RLS) with Power BI" (May 13, 2026) | full workflow, DAX patterns, B2B and service principal caveats | covers only the semantic model layer, no comparison with warehouse or OneLake RLS |
| learn.microsoft.com RLS guidance for Power BI Desktop | role design, testing, performance tips | last updated 2024, no Fabric or Direct Lake |
| Training module and community posts | step-by-step role creation | static examples, nothing on DirectQuery fallback, OneLake security or group drift |

**Gaps this article fills:** No page on page one answers the Fabric question: there are three places to define RLS (semantic model, warehouse or SQL analytics endpoint, OneLake security), and the choice changes who is filtered, which engines enforce it and whether Direct Lake stays fast. This article compares the three layers in one table, shows how Direct Lake reacts to each, explains the Viewer-only rule and the DefaultReader trap, gives a worked example across a lakehouse, a warehouse and a report, and ends with a test and audit routine. DAX basics are in the previous unit, governance and lineage in the next.

---

# Row-Level Security in Microsoft Fabric: Semantic Model, Warehouse and OneLake RLS

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** In Microsoft Fabric you can define row-level security in three places: as DAX roles in a Power BI semantic model, as T-SQL security policies in a warehouse or SQL analytics endpoint, or as OneLake security roles on the data item [1][3][4]. Semantic model RLS only protects that model. OneLake security applies its rules across Fabric engines such as Spark, the SQL analytics endpoint and Direct Lake on OneLake [7]. In semantic model and OneLake security RLS, workspace Admins, Members and Contributors are not filtered, so those rules only protect Viewers and users with item permissions [1][4]. Warehouse RLS is the exception: its policies apply to every user [3].

> **Key takeaways**
> - Pick the layer by the paths users have to the data. If users can query the lakehouse or warehouse directly, model-only RLS is not enough [7].
> - Semantic model RLS uses DAX filters in roles. Users in several roles see the union of all their roles [1][2].
> - Dynamic RLS with USERPRINCIPALNAME() and a user-mapping table is the most common pattern. USERNAME() returns DOMAIN\user in Power BI Desktop but the UPN in the service [1][11].
> - SQL RLS on the SQL analytics endpoint forces Direct Lake on SQL into DirectQuery fallback. Direct Lake on OneLake has no fallback and returns an error instead [7][8].
> - OneLake security RLS supports static rules only, one role per user is recommended, and users must be removed from DefaultReader or they keep full access [4][5][12].
> - Test in the service with real accounts, including guests. "Test as role" uses your own identity for USERPRINCIPALNAME() [11].

> **About this unit:** This is unit 14 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [how DAX thinks compared to Excel formulas](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/), which you need for RLS filters. The next unit covers [governance, domains and lineage in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/).

## RLS in Fabric is a system, not a checkbox

The video for this unit, "Row Level Security in Power BI and Fabric: DAX and Roles", repeats one point: RLS is a system. Role definitions, DAX filters and user assignments depend on each other, and a gap in any of them leaks data without an error. Fabric adds a second dimension the video only touches on: the same data is reachable through several engines.

A sales table in a Fabric lakehouse can be read by a Power BI report through a semantic model, by an analyst in the SQL analytics endpoint, by a data scientist in a Spark notebook and by a Fabric data agent. A rule that only lives in the semantic model protects only the first path. Microsoft says this directly: rules defined within a Direct Lake semantic model "only apply within the scope of that model. Other compute engines don't apply these Direct Lake security rules" [7].

So the first design question is "which paths to this data does each user have, and which layer covers all of them".

## Three places to define row-level security in Fabric

| | Semantic model RLS | Warehouse / SQL analytics endpoint RLS | OneLake security RLS |
|---|---|---|---|
| Defined with | DAX filter expressions in roles (Power BI Desktop, web modeling or TMDL) [1] | `CREATE SECURITY POLICY` with an inline table-valued function as predicate [3] | Role in **Manage OneLake security** with a SQL `SELECT ... WHERE` rule per table [12][13] |
| Applies to | Queries against that semantic model (reports, Analyze in Excel, other DAX clients) [1] | Queries against the warehouse or SQL analytics endpoint, "from any application or reporting platform including Power BI" [3] | Fabric engines reading the item, such as Spark, the SQL analytics endpoint in user identity mode and Direct Lake on OneLake; authorized third-party engines are filtered, unauthorized ones are blocked [4][7][9] |
| Dynamic rules per user | Yes: USERPRINCIPALNAME(), USERNAME(), CUSTOMDATA() [1] | Yes: predicate can use USER_NAME() and join to a mapping table [3] | No: "RLS roles don't support dynamic and multitable queries" [4] |
| Not filtered | Workspace Admin, Member, Contributor (Write permission on the model) [1][7] | Security policies apply to all users including dbo; the predicate must allow admins if they need all rows [3] | Workspace Admin, Member, Contributor [4][6] |
| Effect on Direct Lake | Stays in memory | Direct Lake on SQL falls back to DirectQuery; Direct Lake on OneLake errors [7][8] | Direct Lake on OneLake enforces it in memory [7] |

Microsoft's recommendation for Direct Lake models is to enforce data-access rules in OneLake security "so that the rules apply across all compute engines". Semantic model RLS is the right choice when report consumers have no permission to query the lakehouse or warehouse and the model uses a fixed identity instead of single sign-on (SSO) [7]. With SSO, end users can access the data source directly "and might therefore bypass security rules in the semantic model" [7].

## Who RLS filters and who it ignores

This is the most common reason for "RLS doesn't work" tickets, and the warehouse behaves differently from the other two layers.

**Semantic models.** "RLS only restricts data access for users with Viewer permissions. It doesn't apply to workspace Admin, Member, or Contributor roles" [1]. These roles have Write permission on the model, and model data-access rules "aren't enforced for users who have Write permission" [7]. Viewers stay filtered even when they get Build permission, for example when they use Analyze in Excel [1].

**OneLake security.** Roles use a grant model, so they can't deny access that comes from elsewhere, and "these controls don't restrict access for users in the Admin, Member, and Contributor roles at the workspace level" [4]. Contributors and above can read all data in OneLake. Viewers have no data access by default and get it through OneLake security roles [6].

**Warehouse RLS.** This layer behaves differently: security policies apply to all users, including dbo users and members of `db_owner`. "If members of roles like Administrator, Member, or Contributor need to see all rows to troubleshoot or validate data, the security policy must be written to allow that" [3].

The practical rule: put report consumers into the Viewer role or give them item access through an app or sharing, never Contributor "so they can see the workspace". Microsoft's guidance adds that consumers should only have Read permission on the semantic model when RLS must be enforced [2].

## Semantic model RLS step by step

The workflow has four steps [1][11]:

1. **Define roles and rules.** In Power BI Desktop, select **Modeling** > **Manage roles** > **New**, name the role, select the table and write the filter. The default editor covers simple rules. Dynamic rules with USERNAME() or USERPRINCIPALNAME() need **Switch to DAX editor** [11]. A role name can't contain a comma. In the DAX editor, separate arguments with commas even in a German or French locale [11].
2. **Publish** the model and report to a Fabric workspace.
3. **Add members.** In the workspace, open **More options** (...) on the semantic model > **Security** and add users or groups to each role. You need the Contributor role or higher. You can't assign members in Power BI Desktop [1][11].
4. **Validate** with **Test as role** in the same Security page [1].

Each rule is a DAX expression that returns TRUE or FALSE for every row. Only rows that return TRUE are visible [11]. Filters on one table travel along relationships to related tables, in a single direction by default. You can enable **Apply security filter in both directions** on one relationship, but Microsoft warns that this can slow queries [1].

**Which groups work.** Distribution groups, mail-enabled groups and Microsoft Entra security groups can be role members. Microsoft 365 groups can't, and neither can groups created in Power BI [1]. Service principals can't be added to a role either, so RLS isn't applied when a service principal is the final effective identity [14]. Microsoft recommends mapping security groups to roles whenever possible [2].

**Multiple roles add up.** A user in "Sales" and "Marketing" sees the rows of both roles [14]. Microsoft's guidance is to design one role that grants everything a user needs, rather than relying on combinations [2]. Users who aren't in any role typically see no data at all [1].

**RLS filters rows, not columns.** If a user can see a row, they can see all its columns. Use object-level security (OLS) to hide tables or columns, defined in roles with TMDL view or external tools [14][15].

## Static vs dynamic RLS

**Static RLS** hardcodes a value: `[Region] = "West"` [1]. It is quick and easy to read. It also needs one role per region, and every reorganization means a model change. Microsoft suggests that if you only have a few simple static rules, publishing separate semantic models may be the better choice [2].

**Dynamic RLS** uses one role whose filter depends on the signed-in user. Microsoft calls it "the most common approach because it allows a single role definition to filter data differently for each user, based on a user-mapping table in your data model" [1]. A typical pattern in a star schema:

- `UserRegion` table with columns `UserUPN` and `RegionKey`, one row per user and region.
- Relationship from `UserRegion[RegionKey]` to `Region[RegionKey]`, and from `Region` to the `Sales` fact.
- One role with a filter on the mapping table:

```dax
[UserUPN] = USERPRINCIPALNAME()
```

The filter keeps the user's rows in `UserRegion`. For the filter to reach `Region` and `Sales`, the relationship from the mapping table to the dimension must filter in that direction, which is where **Apply security filter in both directions** comes in for some designs [1]. An alternative that avoids bidirectional relationships is a filter on the Region dimension itself:

```dax
'Region'[RegionKey]
    IN CALCULATETABLE (
        VALUES ( UserRegion[RegionKey] ),
        UserRegion[UserUPN] = USERPRINCIPALNAME ()
    )
```

Microsoft's guidance says it is "often more efficient to enforce RLS filters on dimension tables, and not fact tables", and to avoid LOOKUPVALUE when relationships can do the same job [2].

### USERNAME() vs USERPRINCIPALNAME()

The video warns that a filter that works in Desktop can break after publishing. The documentation confirms the cause: in Power BI Desktop, USERNAME() returns DOMAIN\User and USERPRINCIPALNAME() returns user@contoso.com. In the Power BI service, both return the user's UPN [1][11]. A mapping table with `CONTOSO\jdoe` values matches in Desktop and fails in the service. Store UPNs and use USERPRINCIPALNAME().

Two more identity details:

- **B2B guests.** USERPRINCIPALNAME() can return `user@partner.com` or a `#EXT#` format, depending on tenant configuration, and "the exact format isn't guaranteed" [14]. Microsoft's workaround: add a test measure that shows USERPRINCIPALNAME() in a card, have the guest open the report and store exactly that value. Entra security groups with guest members may also not be evaluated correctly; add guests directly by email in that case [1].
- **UPN is not always the email.** The value is the sign-in name, which can differ from the mail address when users have aliases. Build the mapping table from the UPN, not from the `mail` attribute [1].

### Calculated columns and RLS

The video says calculated columns must not drive RLS because they are evaluated at refresh, not when a user views the report. That matches how calculated columns work: values are computed per row and stored in the model (see [unit 13](https://www.m365.fm/learn/course/fabric-analytics-professional/dax-vs-excel-formulas/)). A column can hold static attributes that a rule filters on, such as a region key. It can't know who is looking. Put the user identity check into the role's filter expression.

## RLS and Direct Lake: where the rules must live

Direct Lake models in Fabric come in two flavors, and RLS behaves differently in each. [Unit 11](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/) explains the modes. For security, this is what matters as of December 2026.

**Direct Lake on SQL analytics endpoints** checks permissions through the SQL analytics endpoint. If a query references a table that has SQL RLS, or a view, at the endpoint, the query falls back to DirectQuery mode. With SSO, the consumer's identity decides which rows come back. With a fixed identity, the fixed identity's access decides [7]. If fallback is disabled, those queries fail [7]. Microsoft's fallback fix table is clear: move RLS to the semantic model "or accept DirectQuery fallback" [8].

**Direct Lake on OneLake** does not use the SQL endpoint and "doesn't support fallback to DirectQuery mode". If a table in the SQL analytics endpoint enforces RLS, the visual fails with an error [7]. Instead, it enforces OneLake security OLS and RLS in memory. It first unions the user's OneLake security roles, then intersects the result with the semantic model roles [7]. Microsoft calls Direct Lake on OneLake the recommended option for new semantic models [8].

The data-access options Microsoft lists for Direct Lake [7]:

| Rules in | Direct Lake on SQL | Direct Lake on OneLake | When to use |
|---|---|---|---|
| Semantic model only | Supported | Supported | Consumers have no access to the lakehouse or warehouse; fixed identity connection |
| SQL analytics endpoint only | Supported, falls back to DirectQuery | Not applicable | Users query the warehouse and the model and need the same rules; SSO required; slower |
| OneLake security only | Not applicable | Supported | One set of rules for all Fabric engines, fast in-memory queries |
| Semantic model and SQL endpoint | Supported | Not applicable | Extra overhead; fixed identity |
| Semantic model and OneLake security | Not applicable | Supported | OneLake rules first, then model rules; consider consolidating |

Some limits to plan for [7]: bidirectional relationships aren't supported in a Direct Lake model if the source relies on OneLake security RLS, Direct Lake models that rely on OneLake security don't support backup operations, and after OneLake security changes you must refresh Direct Lake on OneLake models manually or through the refresh API.

## Warehouse and SQL analytics endpoint RLS with T-SQL

For users who query with SQL, the warehouse supports predicate-based RLS, similar to SQL Server [3]. You write an inline table-valued function that returns a row when access is allowed and bind it to a table with a security policy. Microsoft's example, slightly shortened [3]:

```sql
CREATE SCHEMA Security;
GO
CREATE FUNCTION Security.tvf_securitypredicate(@SalesRep AS nvarchar(50))
    RETURNS TABLE
WITH SCHEMABINDING
AS
    RETURN SELECT 1 AS tvf_securitypredicate_result
    WHERE @SalesRep = USER_NAME() OR USER_NAME() = 'manager@contoso.com';
GO
CREATE SECURITY POLICY SalesFilter
ADD FILTER PREDICATE Security.tvf_securitypredicate(SalesRep)
ON sales.Orders
WITH (STATE = ON);
```

Points to know before you use it [3]:

- Each table needs its own policy. Tables without one return unfiltered data.
- In the SQL analytics endpoint of a lakehouse you can't create tables, but you can create schemas, functions and security policies on the existing tables.
- To change the predicate function, drop the policy, alter the function and recreate the policy.
- Creating policies needs `ALTER ANY SECURITY POLICY` and `ALTER` on the schema.
- Side channel risks exist. A query like `SELECT 1/(SALARY-100000) FROM PAYROLL WHERE NAME='John Doe'` can reveal a value through a divide-by-zero error, even though the row is filtered.

One detail ties this layer to OneLake security. SQL analytics endpoints have two access modes. In **delegated identity mode**, the default for new endpoints, the endpoint reads OneLake as the item owner and security is governed by SQL permissions, including RLS. In **user identity mode**, the signed-in user's identity is passed to OneLake and read access is governed by OneLake security roles [9]. An Admin or Member must switch the endpoint to user identity mode once before OneLake security applies there [9].

## OneLake security RLS: one rule for every engine

OneLake security separates two planes. The control plane (workspace roles and item permissions) decides what you can do with an item. The data plane (OneLake security roles) decides which data you can see, down to tables, rows and columns [6]. OneLake security is generally available. Microsoft's GA post on the Fabric Updates Blog (spring 2026) says it "will be enabled by default on all supported item types" and that the rollout would be completed by the end of May 2026 [10].

To create a role with RLS [12]:

1. Open the lakehouse (or another supported item) and select **Manage OneLake security**.
2. On the roles tab select **New**, name the role (letters and digits only, starting with a letter) and grant **Read**. RLS and CLS are only available for roles that grant Read, not ReadWrite.
3. Choose **Selected data**, pick the table, then **Data access** to add the row filter.
4. Add members and select **Create**. Access takes effect as soon as you save.

The rule syntax is a SQL `SELECT` with the filter in the `WHERE` clause, for example `SELECT * FROM Sales WHERE Amount > 50000 AND State='CA'`. Rules can have at most 1,000 characters, compare strings case-insensitively and must match the table name exactly, or users see no rows [13].

Limits:

- **Static only.** No USERPRINCIPALNAME(), no joins to a mapping table [4]. Per-user rules therefore mean one role per group of users.
- **One role per user.** RLS and CLS must sit in a single role. A user in one role with RLS and another with CLS on the same table gets query errors [4]. Microsoft also recommends consolidating RLS and OLS into one role per user for Direct Lake [7].
- **DefaultReader.** Lakehouses get a `DefaultReader` role that gives all users with ReadAll permission read access. "When you add a user to a OneLake security role, remove them from the DefaultReader role. Otherwise, they keep full access to the data" [12]. If you delete DefaultReader, users who relied on it lose data access [5].
- **Latency.** Role definition changes take about 5 minutes. Changes to a group in a role take about an hour, and some engines need another hour because of caching [5].
- **Scale and identity.** Up to 250 roles per item (1,000 on request), 500 members and 500 permissions per role. Distribution lists in a role can't be resolved by the SQL analytics endpoint. B2B guests need the most inclusive guest access setting in Entra External ID [5].

## Worked example: one regional sales model across three engines

**Situation.** A distributor has a gold lakehouse with Sales, Region, Product and Date tables. Twelve regional managers must see only their region in Power BI. Two controllers query the same tables in SQL. A data scientist uses notebooks for forecasting across all regions. The BI team are workspace Members.

**Decision.** The managers use only reports. The controllers and the data scientist need all rows. Nobody outside the BI team needs filtered SQL or Spark access today. So the paths that need filtering are only the reports.

**Design.**

| Item | Setting | Why |
|---|---|---|
| Workspace | BI team Members; managers not in the workspace | Members are never filtered [1] |
| Org app | Managers get the report through the app (Viewer-level access) | RLS applies to Viewers [1] |
| Semantic model | Direct Lake on OneLake, dynamic RLS role "RegionManager" with the `UserRegion` mapping table | Per-user rules need DAX; OneLake RLS is static only [1][4] |
| Model connection | Fixed identity, SSO off | Managers don't need lakehouse permissions and can't bypass the model [7] |
| Lakehouse | Controllers and data scientist get item access with a OneLake security role on all tables | Data plane access without workspace roles [6] |
| Role members | One Entra security group "RLS-RegionManagers" in the role | Groups instead of single users [2] |

**What changes when SQL users need filtering.** If next year the regional managers also get SQL access, model RLS no longer covers them. The team then has two options. One: twelve OneLake security roles with static `WHERE Region = '...'` rules, one per region group, enforced in Spark, SQL (user identity mode) and Direct Lake on OneLake [4][9]. Two: SQL RLS in the warehouse with a dynamic predicate, accepting DirectQuery fallback for a Direct Lake on SQL model [3][7]. The trade-off is static rules with fast queries against dynamic rules with slower queries. Document the decision, as the [governance unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/) recommends.

## Testing and auditing RLS

**Test as role.** In the service, open **Security** on the model, select **More options** next to a role and **Test as role**. Then use **Now viewing as** to test other roles, combinations or a specific person [1]. Check that visuals show only rows that match the role and, for dynamic RLS, the identity in the header [1].

Know what Test as role can't show [1][14]:

- It uses your own identity for USERPRINCIPALNAME(), so it can't show what a B2B guest or service principal sees.
- It doesn't work for DirectQuery models with SSO, or for paginated reports, and only shows reports in the model's workspace.
- Q&A, quick insights and Copilot can't be validated with it.

So test in the cloud with real accounts, as the video advises. Keep a few Viewer-level test accounts, plus one guest account if you share externally.

**Embedded and service principals.** With app-owns-data embedding, USERPRINCIPALNAME() returns the service principal's application ID or an empty string. Pass an `EffectiveIdentity` with username and roles in the embed token instead [14].

**Group drift.** The video spends a long section on "shadow assignments": people who change teams and stay in old groups. No Fabric feature fixes that. Review RLS membership like any other access:

| Check | Frequency | Where |
|---|---|---|
| Members of each RLS role and its groups | Quarterly | Semantic model > Security; Microsoft Entra admin center |
| Users with Admin, Member or Contributor in workspaces with sensitive models | Monthly | Workspace > Manage access |
| DefaultReader members on lakehouses with OneLake RLS | After every role change | Manage OneLake security [12] |
| Mapping table rows for leavers | Every HR change or monthly | Source table or a pipeline from HR data |
| Test accounts still see what they should | After every release | Real sign-in in the service |

Plan for latency in OneLake security: a group change can take up to about two hours to reach all engines [5].

## Common mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Consumers are workspace Contributors | They see all rows | Viewer role or app access [1] |
| USERNAME() with DOMAIN\user values | Works in Desktop, no data in the service | USERPRINCIPALNAME() and UPNs [11] |
| Model RLS with SSO and lakehouse access | Users bypass the model in SQL or notebooks | OneLake security, or fixed identity and no item access [7] |
| SQL RLS under a Direct Lake on SQL model | Silent DirectQuery fallback and slow reports | Move RLS to the model or OneLake security [8] |
| User added to a OneLake role but still in DefaultReader | User keeps full access | Remove from DefaultReader [12] |
| RLS and CLS in two different OneLake roles | Query errors | One role per user [4] |
| Microsoft 365 group as role member | Can't be added | Entra security group [1] |
| Only "Test as role" for guest users | Guests see no data in production | Test with the real guest account [1] |

## Limits and licensing (as of December 2026)

- Semantic model RLS: roles must be defined in Power BI Desktop or while editing the model in the service; service principals can't be role members; USERELATIONSHIP() in measures can cause errors with RLS enabled [1][14].
- Warehouse RLS works on the warehouse and the SQL analytics endpoint; it only applies to queries on those endpoints [3].
- OneLake security: static RLS rules, 1,000 characters per rule, 250 roles per item by default [5][13]. Spark access to secured tables needs Spark 3.5 and Fabric runtime 1.3, and schema-enabled lakehouses are recommended [5].
- Enforcement in authorized third-party engines is in preview [6].
- RLS doesn't change licensing. Viewing shared content still requires the usual Power BI and Fabric licenses, which [unit 7](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/) explains.

## FAQ

### Does row-level security apply to workspace members in Fabric?

Not in semantic models or OneLake security. Semantic model RLS only filters users with Viewer permissions, because Admins, Members and Contributors have Write permission on the model [1][7]. OneLake security roles don't restrict them either [4]. Warehouse RLS policies apply to all users unless the predicate allows them [3].

### Where should I define RLS in Microsoft Fabric?

Where it covers every path users have to the data. Microsoft recommends OneLake security for rules across all engines, and semantic model RLS when consumers can't query the lakehouse or warehouse and the model uses a fixed identity [7].

### Why does my RLS work in Power BI Desktop but not after publishing?

Most often because the rule uses USERNAME(). In Desktop it returns DOMAIN\User, in the service it returns the UPN [11]. Store UPNs in the mapping table and use USERPRINCIPALNAME().

### Does Direct Lake support row-level security?

Yes. Semantic model RLS works with Direct Lake. Direct Lake on OneLake also enforces OneLake security RLS in memory. SQL RLS at the SQL analytics endpoint makes Direct Lake on SQL fall back to DirectQuery and makes Direct Lake on OneLake return errors [7].

### Can OneLake security use dynamic row-level security?

Not as of December 2026. Microsoft states that OneLake RLS roles don't support dynamic and multitable queries [4]. Use semantic model RLS or warehouse RLS for per-user rules.

### What happens if a user is in two RLS roles?

In a semantic model, roles are additive: the user sees the rows of both roles [14]. In OneLake security, RLS and CLS in separate roles on the same table lead to query errors [4].

### Can I hide columns with RLS?

No. RLS filters rows. Use object-level security in the semantic model or column-level security in OneLake security [4][15].

## Conclusion: decide the layer, then write the rule

Row-level security in Fabric starts with a map of access paths, not with DAX. Reports-only users can be covered by semantic model RLS with a fixed identity. Users who also reach the lakehouse or warehouse need rules in OneLake security or SQL. Direct Lake then decides whether your queries stay fast. In the model and OneLake layers, Admins, Members and Contributors see everything, and membership drifts unless someone owns the review.

Next steps:

1. List every path to your most sensitive table: model, SQL endpoint, notebooks, agents.
2. Pick one layer per path using the comparison table and write the decision down.
3. Replace any USERNAME() rules and set up two real test accounts.
4. Check DefaultReader on every lakehouse that uses OneLake RLS.
5. Continue with [unit 15: governance, domains and lineage](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/), and see [unit 2 on OneLake](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-onelake/) and [unit 4 on lakehouse vs warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/) for the storage side. Agents that query secured data come up in [unit 20 on Fabric data agents](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-agents/).

All units and the final test are on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/). Short definitions: [row-level security](https://www.m365.fm/entity/row-level-security/), [object-level security](https://www.m365.fm/entity/object-level-security/), [OneLake security](https://www.m365.fm/entity/onelake-security/), [Direct Lake](https://www.m365.fm/entity/direct-lake/), [SQL analytics endpoint](https://www.m365.fm/entity/sql-analytics-endpoint/), [Fabric warehouse](https://www.m365.fm/entity/fabric-warehouse/) and [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. Row-level security (RLS) with Power BI (last updated May 13, 2026). Microsoft Learn (Fabric documentation). https://learn.microsoft.com/fabric/security/service-admin-row-level-security (S)
2. Row-level security (RLS) guidance in Power BI Desktop (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/power-bi/guidance/rls-guidance (S)
3. Row-level security in Fabric Data Warehouse (last updated August 1, 2024). Microsoft Learn. https://learn.microsoft.com/fabric/data-warehouse/row-level-security (S)
4. Table, column, and row-level security in OneLake (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/onelake/security/table-column-row-security (S)
5. OneLake security access control model (last updated August 28, 2026; limits and latencies). Microsoft Learn. https://learn.microsoft.com/fabric/onelake/security/data-access-control-model (S)
6. OneLake data security overview (get started; last updated September 1, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/onelake/security/get-started-security (S)
7. Integrate Direct Lake security (last updated September 22, 2025). Microsoft Learn. https://learn.microsoft.com/fabric/fundamentals/direct-lake-security-integration (S)
8. How Direct Lake works (DirectQuery fallback; last updated September 22, 2025). Microsoft Learn. https://learn.microsoft.com/fabric/fundamentals/direct-lake-how-it-works (S)
9. SQL analytics endpoint and OneLake security (access modes; last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/onelake/security/sql-analytics-endpoint-onelake-security (S)
10. OneLake security (Generally Available). Microsoft Fabric Updates Blog, spring 2026 (no date shown on the page; rollout "completed by the end of May"). https://community.fabric.microsoft.com/t5/Fabric-Updates-Blog/OneLake-security-Generally-Available/bc-p/5178698 (S)
11. Define roles and rules in Power BI Desktop; using the username() or userprincipalname() DAX function (include files of source 1, last updated October 22, 2025 and September 20, 2024). Microsoft Learn. https://learn.microsoft.com/fabric/security/service-admin-row-level-security (S)
12. Create and manage OneLake security roles (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/onelake/security/create-manage-roles (S)
13. OneLake row-level security (RLS) syntax (last updated July 27, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/onelake/security/row-level-security-syntax (S)
14. RLS considerations and limitations, dynamic RLS considerations and FAQ (include files of source 1, last updated September 20, 2024 and later). Microsoft Learn. https://learn.microsoft.com/fabric/security/service-admin-row-level-security (S)
15. Object-level security (OLS) (last updated July 1, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/security/service-admin-object-level-security (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training "Enforce semantic model security", Microsoft Learn "Planning concept: row-level security" (Fabric IQ), Fabric Community blog "Row-Level Security".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 14 "Row-level security" ("Roles and DAX filters across Power BI and Fabric"). Video: oa4q2dfdQaU "Row Level Security in Power BI and Fabric: DAX and Roles" (English summary and chapters read; German transcript read in large parts; the opening is an ad for an M365 conference in January 2027 and is not used).
- Video statements checked: USERNAME vs USERPRINCIPALNAME in Desktop and service (confirmed [11]); static vs dynamic RLS with an access table (confirmed [1]); calculated columns evaluated at refresh (consistent with the DAX overview used in unit 13); testing with real accounts in the cloud (confirmed by Test as role limits [1][14]); group drift (our recommendation, no Microsoft number for semantic model RLS; OneLake latency from [5]). Not repeated because no source was found: "Microsoft's security reports name misconfigured RLS as a main cause of data exposure" and "role assignment errors are the most common cause". The video still says "Azure AD"; the article uses Microsoft Entra ID.
- Fabric docs were read as source files from raw.githubusercontent.com/MicrosoftDocs/fabric-docs (main branch) on 2026-12-08; the Power BI RLS guidance [2] and the GA blog post [10] with WebFetch. Sources 11 and 14 are include files rendered into source 1; they are listed separately because they carry their own dates.
- Boundaries: DAX basics (unit 13), Direct Lake modes (unit 11), OneLake (unit 2), governance and lineage (unit 15) are linked, not repeated. The Power BI Reporting Professional course has its own RLS unit focused on reports; this article keeps the Fabric multi-layer angle.
- Our recommendations, not from a source: the access-path-first approach, the worked example (illustrative), the audit table and frequencies, the mistakes table wording.
- Volatile: OneLake security feature set (dynamic RLS not supported, third-party engines in preview), Direct Lake limitations (Microsoft notes they "evolve rapidly" [7]), GA blog post date not shown on the page (rollout "by the end of May").

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video summary and German transcript and 15 sources opened today (13 Microsoft Learn pages or include files, 1 Microsoft Learn guidance page, 1 Fabric Updates Blog post). No pre-written source article existed for this course.
- Internal links: course page (3x), units 13 (previous), 15 (next), 11, 7, 2, 4, 20 (slugs from `artikel-slugs.txt`, written in parallel); entities row-level-security, object-level-security, onelake-security, direct-lake, sql-analytics-endpoint, fabric-warehouse, entra-id, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,571 after trimming a first draft of 4,615.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- OneLake security GA: the GA post [10] shows no publish date; it says the rollout "will be completed by the end of May" and that security is on by default for supported item types. The FabCon and SQLCon 2026 OneLake post (March or April 2026) still said GA "in the coming weeks". Wording changed from "rollout completed" to the announced timing, dated spring 2026.
- Rechecked against fabric-docs source files: Direct Lake security integration [7] (fallback, union then intersect, bidirectional and backup limits, manual refresh), Direct Lake on OneLake recommended for new models [8], delegated identity mode as default for new SQL analytics endpoints [9], OneLake RLS static only [4], DefaultReader warning and Read-only roles for RLS/CLS [12], 1,000-character rules and case-insensitive collation [13], 250 roles and latencies [5], third-party engines preview [6]. All confirmed; no other changes.

### Round B: critic/SEO/expert 2026-12-08

- Expert fix: the short answer, the "who RLS filters" intro, the first FAQ and the conclusion said workspace Admins, Members and Contributors are unfiltered "in every layer", which contradicted the warehouse section [3]. Now limited to semantic model and OneLake security RLS; warehouse policies apply to every user.
- Search intent answered before the first H2; prev (unit 13), next (unit 15) and course page (2x) links correct. Meta title 57, description 148 characters.
- Trimmed a fallback sentence that repeated the Direct Lake section and some filler.
- Word count: 4,579.

### Round A (Power BI course cross-check): 2026-12-08

- Source 15 date corrected from June 30, 2026 (the page's ms.date) to July 1, 2026, the "Last updated" date shown on the page, for consistency with the Power BI course unit power-bi-row-level-security. No text changes; word count unchanged.
