# SEO metadata

| Field | Value |
|---|---|
| Meta title | DLP for Fabric and Power Platform: Purview Admin Guide (54 characters) |
| Meta description | Extend DLP beyond mail and files: Purview DLP for Fabric and Power BI, label-based protection policies, Power Platform data policies and ACP. (141 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/` |
| Main keyword | DLP for Fabric and Power Platform |
| Search intent | Practical: "How do I extend data loss prevention from Exchange, SharePoint and OneDrive to Microsoft Fabric, Power BI, Power Apps, Power Automate and Copilot Studio, which tool owns which part, and how do I roll it out without breaking business processes?" Audience: security, compliance and data protection practitioners who already run Purview DLP for Microsoft 365 and now own the data and low-code platforms |
| Secondary keywords | Purview DLP Fabric, DLP for Power BI semantic models, Fabric lakehouse DLP, DLP restrict access Fabric, Fabric protection policies, Power Platform data policies, advanced connector policies ACP, connector endpoint filtering, custom connector DLP, Power Platform tenant isolation, nonblockable connectors |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,570 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Purview DLP Fabric Power Platform data policies guide" and related terms. Page one is led by Microsoft Learn: "Get started with data loss prevention policies for Fabric and Power BI", "Configure data loss prevention policies for Fabric", the Power BI implementation planning page on DLP, and a Learn training module on Power Platform data policies. The Fabric blog has announcement posts (restrict access for semantic models and lakehouses, protection policies GA) and a best-practices post. Partner blogs follow.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Get started with DLP policies for Fabric and Power BI" (last updated July 22, 2026) | 2,000 | supported item types, triggers, actions, limits | Fabric only; no word on Power Platform data policies or how the two fit together |
| learn.microsoft.com "Configure DLP policies for Fabric" | 1,800 | click path, conditions, overrides | no rollout or testing guidance |
| learn.microsoft.com Power Platform "Data policies" and "Advanced connector policies" (November 18, 2026) | 2,000 and 5,000 | full connector model, ACP migration plan | no link to Purview, labels or Fabric |
| Fabric blog posts on restrict access and protection policies | 800 each | what is new | announcement style, no comparison, no limits table |

**Gaps this article fills:** No ranking page explains that "DLP for Fabric" and "DLP for Power Platform" are two different engines with two different admin centers, two different licenses and two different ways of failing. This article puts both into one plan for a security team: what each engine inspects, which control to pick for which leak path, how ACP changes the old Business and Non-business model, and how to test without suspending critical flows. The Power Platform course already covers environments and Managed Environments; this unit links there and stays on the data protection angle.

---

# DLP for Fabric and Power Platform: Extend Purview Beyond Mail and Files

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** DLP for Fabric and Power Platform is two separate tools. Microsoft Purview DLP scans the content of Fabric and Power BI items (semantic models, lakehouses, warehouses, KQL, mirrored, SQL and Cosmos databases) for sensitive information types and sensitivity labels, then shows policy tips, raises alerts or restricts access [1][2]. Power Platform data policies do not look at content at all. They control which connectors, actions and endpoints apps, flows and agents may combine [6][7]. You need both, plus label-based protection policies in Fabric [4], and a staged rollout that tests before it blocks.

> **Key takeaways**
> - Purview DLP for Fabric uses one location, **Fabric and Power BI workspaces**, one template (**Custom policy**), and only works for workspaces on Fabric or Premium capacity [2][1].
> - Advanced classifiers (exact data match, trainable classifiers, credential classifiers, named entities) return no results in Fabric DLP [1].
> - DLP evaluation in Fabric consumes capacity, and the admin who builds the policy needs an E5-level license or Purview capacities [1][2].
> - Power Platform data policies sort connectors into Business, Non-business and Blocked. Some core connectors, such as SharePoint, Dataverse and Microsoft Teams, cannot be blocked there [8].
> - Advanced connector policies (ACP) replace that model with a strict allowlist. On managed environments they can block any connector, including the "nonblockable" ones [11].
> - ACP has no data groups. It does not stop a maker from mixing two allowed connectors, so keep classic data policies in mixed mode where you rely on that separation [11].

> **About this unit:** This is unit 4 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit takes data loss prevention beyond Exchange, SharePoint and OneDrive into Microsoft Fabric and the Power Platform. The previous unit covers [sensitivity labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/). The next unit covers [DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/).

## What the video covers and what changed

The video for this unit, "Data Loss Prevention Policies for Fabric and Power Platform" (about 22 minutes), walks through the blind spots: new and custom connectors that nobody reviewed, Power Apps that write to a personal OneDrive or Dropbox, production data copied into ungoverned test environments, and a custom connector that sends HR data to a public API. The second half is about method: classify connectors by real workflows, talk to power users, test in a sandbox, roll out in phases and read the activity logs.

The method is still right. Three things have moved since the video was recorded, so watch it with these updates in mind:

1. **The name.** The Power Platform admin center now says "data policies", not DLP policies [6].
2. **Advanced connector policies.** ACP is a default-deny allowlist that blocks new connectors automatically [11], which closes the video's "new connectors slip in" gap for certified connectors.
3. **Fabric content inspection.** Purview DLP now covers lakehouses, warehouses and several database types, not just semantic models, and can restrict access [1]. Label-based protection policies add a second layer [4].

The video says studies show leaks "rarely" use the main channels but names no study. Treat that as opinion.

## Two engines, one goal

Before you build anything, separate the two tools in your head. They share the word "DLP" and almost nothing else.

| | Purview DLP for Fabric and Power BI | Power Platform data policies and ACP |
|---|---|---|
| What it inspects | the data inside items: sensitive information types and sensitivity labels [1] | the plumbing: connectors, connector actions, endpoints, MCP servers [6][11] |
| Where you configure it | Microsoft Purview portal, Data loss prevention, Policies [2] | Power Platform admin center, Security, Data and privacy [7][11] |
| Who configures it | Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator role group [2] | Power Platform Administrator for tenant policies; environment admins for environment policies [7] |
| What it can do | policy tip, alert, restrict access [1] | block saving, suspend or quarantine apps, flows and agents, disable connections [6] |
| Licensing gate | admin needs Microsoft 365 E5, E5 Compliance, E5 Information Protection and Governance, or Purview capacities [2]; workspaces must be on Fabric or Premium capacity [1] | data policies need no extra license; blocking nonblockable connectors with ACP needs managed environments [11] |

The practical consequence: a flow that moves a lakehouse export to Gmail is invisible to Purview DLP for Fabric, which only sees the lakehouse content. Only a data policy or ACP can stop the Gmail step. Conversely, a data policy cannot tell whether a table holds salary data. Only Purview can.

Microsoft 365 DLP for Exchange, SharePoint, OneDrive and Teams is the third engine, and this unit assumes you run it. If not, start with our guide to [create a Microsoft 365 DLP policy step by step](https://www.m365.fm/community/u/mirko-p/blog/create-dlp-policy-step-by-step-an-essential-guide-for-microsoft-365/).

## Purview DLP for Fabric and Power BI

### What it covers

As of December 2026, Purview DLP policies for Fabric and Power BI support these item types: semantic models, lakehouses, warehouses, KQL databases, mirrored databases, SQL databases and Cosmos databases [1].

The policy runs on events, not on a schedule you control [1]:

- **Semantic models** are evaluated on publish, republish, on-demand refresh and scheduled refresh. They are not evaluated when the event comes from an account that uses service principal authentication, or when the model owner is a service principal.
- **Fabric items** such as lakehouses, SQL databases and mirrored databases are evaluated "when the data within it changes", for example new data, a new source, new or updated tables.

The service principal gap matters: many data teams refresh through service principals, and those refreshes are not evaluated [1]. Ask how refreshes run before you promise coverage.

### Conditions you can and cannot use

Rules support two kinds of conditions: sensitivity labels and a subset of sensitive information types [1]. For a sensitive information type you set an instance count from 1 to 500 (or 500 to "Any") and a confidence level [2]. You can group conditions with "Any of these" or "All of these" and join groups with AND or OR [2].

What does not work: exact data match, trainable classifiers, credential classifiers and named entities. The documentation is blunt: "If you select an advanced classifier in the condition of a policy, the policy returns no results even if the item contains data that satisfies the advanced classifier" [1]. If your Microsoft 365 DLP program relies on an EDM classifier for customer IDs, you cannot reuse it here. Build a pattern-based sensitive information type instead, or rely on labels.

Unit 2, [data classification](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-classification/), explains how these classifier types differ.

### Data limits

Fabric DLP only scans tables stored in Delta format. It supports all primitive Delta types except `timestamp_ntz`, and skips Binary, Struct, Array, List, Map, Json, Enum, Interval and Void columns, as well as data compressed with LZ4, Zstd or Gzip [1]. For semantic models, sample models, streaming datasets and models that use DirectQuery or live connection (including mixed storage models) are not supported [1].

In plain words: an import-mode model on Premium or Fabric capacity is covered; a DirectQuery model over the same data is not. Map coverage per data product, not per workspace.

### The three actions

Fabric DLP supports three actions [1]:

1. **Policy tip.** The item gets an icon. Owners see the details on a side pane.
2. **Alert.** Alert emails go to admins and users, and the alerts appear on the **Alerts** tab in the Purview portal.
3. **Restrict access.** On a match, "the policy restricts access to the data owners or to members of the organization, depending on the policy configuration. All other users lose access to the item" [1]. In the rule builder this is the option **Block users from receiving email, or accessing shared SharePoint, OneDrive, and Teams files, and Power BI items**, with a choice of blocking everyone or only people outside your organization [2].

When you turn on restrict access, user overrides are allowed automatically [2]. That is a deliberate design: the owner can always unblock their own item. It is also a weakness you must monitor, because an override means "from now on the policy will no longer check the item for sensitive data" [2].

### Overrides and false positives

Owners are users with the Admin or Member role in the workspace [2]. On the side pane they can report a false positive, override, or do both, optionally with a business justification [2][3]. Every choice is written to the audit log [3]. If an owner removes the sensitive data, the next evaluation removes the tip [3].

Require a business justification and review overrides weekly in the first month. They are your best tuning data.

### Create the policy

1. Open the Purview portal, **Data loss prevention** > **Policies** > **+ Create policy** [2].
2. Choose **Custom** > **Custom policy**. No other templates are supported for Fabric [2][1].
3. Name the policy. Skip admin units; they are not supported for Fabric and Power BI [2].
4. Select **Fabric and Power BI workspaces** as the only location. Include or exclude workspaces with **Edit** [2].
5. Choose **Create or customize advanced DLP rules** and create a rule with conditions, actions, user notifications, overrides and incident reports [2].
6. Save. Onboarding a new tenant can take "a few hours" depending on the number of workspaces [1].

Put two facts in your runbook: "DLP evaluation workloads impact capacity consumption" [1], so tell the capacity owner first, and Fabric DLP is not available in the China North region [1].

## Label-based protection policies in Fabric

DLP reacts to content. Protection policies react to a label. They are the Fabric equivalent of "only these people may open anything labeled Highly Confidential".

Each protection policy is tied to one sensitivity label. Users and groups named in the policy keep the permissions they already have on items with that label; everyone else is blocked [4]. Requirements and limits as of December 2026 [4]:

- The label must be scoped to **Files & other data assets** and use the **Control access** protection setting.
- The Fabric tenant setting **Allow users to apply sensitivity labels for content** must be on.
- Supported: all native Fabric item types (lakehouses, notebooks, pipelines and others) and Power BI semantic models. Not supported: reports and dashboards.
- Up to 50 protection policies, up to 100 users and groups per policy.
- No guest or external users.
- Deployment pipelines and Git integration ignore protection policies and use workspace permissions.
- Up to 24 hours before a new policy protects labeled items.
- The person who last applied the label is never blocked, even if not named in the policy.

The last point is easy to miss: a data engineer who labels a lakehouse keeps access. Plan who may apply the protected label.

Protection policies only work if items carry labels. Fabric helps with downstream inheritance, inheritance on creation and default labeling, with limits by item type [5]. Labels and their access control also follow data out of Power BI into Excel, PDF, PowerPoint, Analyze in Excel and .pbix downloads [5]. Every other export path, including export to .csv and cross-tenant external data sharing, does not carry access control [5]. Unit 3 covers [how to design those labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/).

## Power Platform data policies

### The classic model

Data policies are "guardrails to help reduce the risk of users unintentionally exposing organizational data" for Power Apps, Power Automate and Copilot Studio [6]. Each policy puts connectors into three groups [7]:

- **Business:** connectors for sensitive data. They can share data with each other.
- **Non-business:** connectors for non-sensitive data. They can share data with each other but not with Business.
- **Blocked:** cannot be used where the policy applies.

New connectors land in the default group. Microsoft recommends **Non-business** as the default [7]. If you set the default to Blocked, new blockable connectors are blocked and new unblockable ones still go to Non-business [7].

The path: Power Platform admin center > **Security** > **Data and privacy** > **Data policy** > **+ New Policy** [7]. Tenant-level policies need the Power Platform Administrator role. Environment admins (or the System Administrator in a Dataverse environment) can create environment-level policies but cannot edit tenant policies, and an environment policy cannot override a tenant-wide one [7]. When several policies apply to one environment, the combined effect is the most restrictive result [11].

### Connectors you cannot block

To keep the platform working, data policies cannot block some connectors: Microsoft 365 ones such as SharePoint, Microsoft 365 Outlook, OneDrive for Business, Excel Online (Business), Microsoft Teams, Planner and Power BI, and core platform ones such as Dataverse, Approvals, Notifications and Microsoft Copilot Studio [8]. You can only move them between Business and Non-business [8].

This is why many "DLP-protected" tenants still leak. If SharePoint and Outlook are both Business, a flow that emails a confidential list to an external address passes every data policy. Data policies decide which connectors meet, not what flows through them. That job belongs to Exchange DLP for the email and to [Purview DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/) when the same data goes through Copilot.

### Finer controls in classic data policies

- **Connector action control** limits access to specific actions of a connector, not only the whole connector [6].
- **Connector endpoint filtering (preview)** sets an ordered list of Allow and Deny URL patterns, ending with a `*` rule, for HTTP, HTTP with Microsoft Entra ID, HTTP Webhook, SQL Server, Azure Blob Storage, SMTP, Browser Automation and UI Automation [10]. The rules are enforced instantly when you save [10]. The big limit: "Endpoint filtering rules don't apply to environment variables, custom inputs, or any endpoint dynamically created at runtime" [10]. A flow that reads its SQL server name from a variable bypasses your filter.
- **Custom connectors.** Environment admins classify custom connectors by name. Tenant admins classify them by host URL pattern, ending with a `*` rule that defaults to **Ignore** [9]. Change that default deliberately. "Ignore" defers to other policies; if none applies, custom connectors are unrestricted.
- **Tenant isolation** blocks inbound and outbound cross-tenant connections for connectors that use Microsoft Entra ID authentication, with an allowlist of tenants [12]. It does not cover connectors that use other authentication, and the Azure DevOps connector has a known issue where isolation is not enforced [12]. Tenant isolation is the answer to "a maker connected our app to their personal Microsoft 365 tenant".

### What happens when you save

When a policy changes, every app, flow and chatbot in scope is re-evaluated. Violating items are put in a **suspended** or **quarantine** state and cannot run; connections to fully blocked connectors are **disabled**. Running items that hit a blocked connection fail at runtime. Enforcement "usually" takes up to an hour and "in the most extreme cases" up to 24 hours [6]. That is why the video's advice to test in a sandbox first is not optional.

## Advanced connector policies: the allowlist model

ACP is Microsoft's "next generation" for connector governance. It replaces Business, Non-business and Blocked with "a strict allowlist" [11]. Key rules from the documentation (page dated November 18, 2026) [11]:

- **Default deny.** Every connector and action is blocked unless allowed. New connectors are blocked automatically.
- **Scope.** One effective policy per environment, set on the environment itself (Security > Data and privacy > Advanced connector policies) or inherited from an environment group (Manage > Environment groups > Rules > Advanced connector policies > Publish rules).
- **Action visibility.** ACP shows triggers, deprecated actions and internal actions (marked **[INTERNAL]**) that makers never see. If you allow only some actions of a connector, every other internal action is blocked, including ones added later.
- **MCP servers.** You can block a whole MCP server. Blocking single MCP tools is not available yet.
- **Nonblockable connectors.** On managed environments, ACP can block any connector or action, including SharePoint or Dataverse. On non-managed environments, nonblockable connectors stay nonblockable.
- **Coverage gaps.** ACP covers certified connectors only. Custom connectors and HTTP connectors are "not yet supported" and still need classic data policies. Virtual connectors (for example Copilot Studio channels) will never be supported; Copilot Studio controls move to dedicated agent settings such as agent access channels and authentication for agents (both preview).

### Mixed mode versus ACP-only mode

When you first enable ACP, it runs in **mixed mode**: classic data policies are still evaluated and "the most restrictive settings from both are enforced" [11]. **ACP-only mode** ignores classic data policies for that scope without deleting them [11].

Read this sentence from Microsoft twice: "ACP doesn't have data groups, so it doesn't stop makers from using Business and Non-business connectors together in the same app, flow, or agent" [11]. If your security model depends on "SharePoint may never meet Dropbox in one flow", ACP alone does not give you that. Either do not allow Dropbox at all in that scope, or stay in mixed mode with a data policy that keeps the groups.

In short: ACP shrinks the attack surface; classic data policies keep allowed connectors apart. Mixed mode gives you both.

## Which control stops which leak

Use this table when someone asks "would DLP have stopped this?"

| Leak path | Control that stops it | Notes |
|---|---|---|
| Semantic model with personal data shared org-wide | Purview DLP for Fabric with restrict access [1][2] | import mode only; owner can override |
| Lakehouse table with card numbers visible to all workspace viewers | Purview DLP for Fabric (Delta tables) [1] | not with EDM or trainable classifiers |
| "Highly Confidential" lakehouse opened by a new team member | protection policy on the label [4] | label issuer always keeps access |
| Flow copies a SharePoint list to personal Dropbox | data policy: Dropbox Blocked or Non-business [7]; or ACP: Dropbox not allowed [11] | ACP alone does not separate allowed connectors |
| App writes to a personal Microsoft 365 tenant | tenant isolation [12] | Entra ID connectors only |
| HTTP action posts to an unknown API | endpoint filtering [10] or block HTTP [7] | dynamic URLs bypass filters |
| Custom connector to a public HR API | tenant policy URL pattern for custom connectors [9] | ACP does not cover custom connectors yet [11] |
| Export of a labeled report to Excel | label follows the file with access control [5] | .csv export loses it |

## Rollout without breaking workflows

The video's second half is the part most teams skip. Here is a concrete version, built on the Microsoft migration plan for ACP [11] and the Fabric override model [2].

1. **Week 1, inventory.** Export data policies with `Get-DlpPolicy` and `Get-PowerAppDlpPolicyConnectorConfigurations`; PowerShell shows only explicitly classified connectors, so cross-check in the admin center [11]. List custom connector host URLs [9]. In Fabric, list capacity workspaces, DirectQuery models and service principal refreshes [1]. In managed environments, use **See active data policies for this environment** [13].
2. **Week 2, Fabric tip-only.** One Fabric DLP policy for two or three high-value workspaces, tips and alerts, no restrict access, justified overrides [1][2].
3. **Weeks 3 to 4, Power Platform pilot.** ACP in mixed mode on a group of developer environments, as Microsoft recommends. Confirm **Status: Applied** and run smoke tests: an allowed connector saves and runs, a disallowed one shows a violation, existing apps and flows still work. Design-time enforcement is still rolling out, so test at runtime too [11].
4. **Weeks 5 to 8, enforce.** Turn on restrict access for the pilot workspaces. Move the ACP pilot to ACP-only only if it needs no custom connector, HTTP, endpoint filtering, virtual connector or data group rules [11]. Announce each data policy change before saving [6].
5. **Ongoing.** Keep a data policy for all environments until new environments are governed another way, for example routing into an ACP group [11]. Environment design and routing are covered in the Power Platform course article on [Managed Environments](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/).

## Worked example 1: the finance app and the personal Dropbox

*Illustrative company and numbers.* A distribution company with 1,400 employees runs Power Platform with one tenant-wide data policy. SharePoint, Microsoft 365 Outlook, SQL Server and Dataverse are Business. Everything else, including Dropbox, is Non-business because that is the default group.

An accountant builds a canvas app that reads invoice data from SQL Server. Because Dropbox is Non-business, the app cannot also use Dropbox. Good. But a second, personal flow uses only Excel Online (Business) and Dropbox: it watches a OneDrive Excel file the app exports to and copies it to Dropbox. Excel Online (Business) is nonblockable and was never classified, so it sits in Non-business, next to Dropbox [8]. The flow is compliant.

The fix in three moves:

1. Move Excel Online (Business), OneDrive for Business and every other Microsoft 365 connector to **Business** in the tenant policy [7][8].
2. Move Dropbox, Google Drive and other consumer storage to **Blocked** [7].
3. Set the default group to Blocked for the production environment policy, so new consumer connectors do not arrive as Non-business [7].

Before saving, the team contacts the owners of flows that use Dropbox. After saving, the personal flow is suspended, usually within the hour [6]. Later the team adds ACP in mixed mode for production [11]: the data policy keeps the group separation, ACP blocks new connectors by default.

## Worked example 2: HR semantic model shared too widely

*Illustrative company and numbers.* An HR analytics workspace on a Fabric F64 capacity holds a semantic model with names, bank account numbers and salary bands. The model is in import mode and refreshes nightly under a user account. A report built on it was shared with a 900-member group.

1. The compliance team scopes a Fabric DLP policy to the HR workspace: bank account number types with 10 or more instances, OR the label "Confidential HR" [2]. Tips and alerts only; the next refresh triggers evaluation [1].
2. After one week, they add restrict access, first for people outside the organization, then for everyone except owners, with justified overrides [2].
3. They label the model "Highly Confidential HR" and add a protection policy for the HR analytics group [4]. Reports are not covered by protection policies [4], so they also remove the 900-member share.
4. They brief the capacity owner, because DLP evaluation consumes capacity [1].

Six weeks later, a data engineer changes the refresh to a service principal for reliability. DLP evaluation on refresh stops for that model [1]. The team adds "refresh identity" to the change checklist for HR workspaces. This kind of quiet automation change is the theme of unit 7, [when automation deletes data](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-automation-data-loss-incident/).

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Leaving Microsoft 365 connectors in Non-business | they can meet consumer connectors in one flow [7][8] | move them to Business |
| Default group Non-business in production | new consumer connectors are allowed silently [7] | Blocked as default there, or ACP default deny [11] |
| Custom connector `*` rule left on Ignore | custom connectors may be unrestricted [9] | set a deliberate default |
| Trusting endpoint filtering for SQL | variables and dynamic endpoints bypass it [10] | block the connector or restrict actions |
| Switching to ACP-only too early | custom, HTTP, endpoint and data group rules stop applying [11] | stay in mixed mode until none are needed |
| No owner briefing before restrict access | business users lose access to reports overnight | tip-only first, then restrict |

## Limits and licensing (as of December 2026)

- **Purview DLP for Fabric:** admin license Microsoft 365 E5, E5 Compliance, E5 Information Protection and Governance, or Purview capacities [2]. Workspaces on Fabric or Premium capacity [1]. Evaluation consumes capacity [1]. The Microsoft Purview service description does not list DLP for Power BI or Fabric in its DLP tables [14]; rely on the Fabric configuration page for the license list.
- **Sensitivity labels in Power BI:** included in Microsoft 365 E3, E5, Business Premium and others, plus a Power BI Pro or PPU license to apply labels [14][5].
- **Protection policies:** label licensing (Microsoft 365 E3 or E5), 50 policies, 100 principals each, no guests [4].
- **Data policies:** part of the Power Platform admin center; no extra license named in the documentation [7].
- **ACP:** works on managed and non-managed environments, but blocking nonblockable connectors needs managed environments [11]. Managed environments have their own license rule, covered in the [Managed Environments article](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/).
- **Endpoint filtering:** preview [10].

## FAQ

### Does Microsoft Purview DLP work with Microsoft Fabric?

Yes. Purview DLP policies cover semantic models, lakehouses, warehouses, KQL databases, mirrored databases, SQL databases and Cosmos databases in workspaces on Fabric or Premium capacity [1]. They detect sensitivity labels and a subset of sensitive information types and can show a tip, raise an alert or restrict access [1].

### Can I block SharePoint or Dataverse in a Power Platform data policy?

Not in a classic data policy; they are nonblockable [8]. With advanced connector policies on a managed environment, you can block any connector, including those [11].

### Do advanced connector policies replace data policies?

Partly. ACP covers certified connectors and MCP servers. Custom connectors, HTTP connectors, endpoint filtering and Business/Non-business separation still need classic data policies [11]. Microsoft recommends mixed mode during migration [11].

### Why did my Power Automate flow get suspended?

A data policy changed and the flow now combines connectors from different groups or uses a blocked connector. Violating flows are suspended, usually within an hour and in extreme cases within 24 hours [6]. Our blog shows [how to find the policy behind a suspended flow](https://www.m365.fm/community/u/mirko-p/blog/power-automate-flow-suspended-dlp-violation-find-the-policy/).

### Why is my Fabric DLP policy not detecting anything?

Check four things: the workspace is on Fabric or Premium capacity, the model is not DirectQuery or live connection, the refresh is not run by a service principal, and the rule does not rely only on advanced classifiers [1].

## Conclusion and next steps

Extending DLP beyond mail and files is not one switch. Purview DLP watches what is inside Fabric and Power BI items, protection policies decide who may open labeled items, and data policies and ACP decide which pipes exist between apps, flows, agents and the outside world. Each has failure modes (service principal refreshes, dynamic endpoints, nonblockable connectors, missing data groups) that you only find by testing.

Next steps for this week:

1. Map which workspaces are on capacity and which environments have which data policies.
2. Move Microsoft 365 connectors to Business and consumer storage to Blocked, after contacting affected makers.
3. Pick one high-value Fabric workspace and one group of developer environments as pilots.
4. Start Fabric DLP in tip-only mode and ACP in mixed mode.

Then continue with unit 5, [DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/), where the same thinking applies to prompts and AI answers. For the posture view across all these channels, see unit 18 on [data security for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/). The full course outline is on the [Data Security and Compliance Professional course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365, Copilot, Power Platform and data governance.

# Sources

1. Get started with data loss prevention policies for Fabric and Power BI (last updated July 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-powerbi-get-started (S)
2. Configure data loss prevention policies for Fabric. Microsoft Learn (Fabric). https://learn.microsoft.com/en-us/fabric/governance/data-loss-prevention-configure (S)
3. Respond to a DLP policy violation in Fabric and Power BI. Microsoft Learn (Fabric). https://learn.microsoft.com/en-us/fabric/governance/data-loss-prevention-respond (S)
4. Protection policies in Microsoft Fabric. Microsoft Learn (Fabric). https://learn.microsoft.com/en-us/fabric/governance/protection-policies-overview (S)
5. Information protection in Microsoft Fabric (ms.date July 13, 2026). Microsoft Learn (Fabric). https://learn.microsoft.com/en-us/fabric/governance/information-protection (S)
6. Data policies (last updated October 14, 2026). Microsoft Learn (Power Platform). https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention (S)
7. Manage data policies (last updated April 7, 2026). Microsoft Learn (Power Platform). https://learn.microsoft.com/en-us/power-platform/admin/prevent-data-loss (S)
8. Connector classification, including the list of connectors that you can't block (ms.date November 18, 2026). Microsoft Learn (Power Platform). https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification (S)
9. Data policies for custom connectors (ms.date November 18, 2026). Microsoft Learn (Power Platform). https://learn.microsoft.com/en-us/power-platform/admin/dlp-custom-connector-parity (S)
10. Connector endpoint filtering (preview) (ms.date June 15, 2026). Microsoft Learn (Power Platform). https://learn.microsoft.com/en-us/power-platform/admin/connector-endpoint-filtering (S)
11. Advanced connector policies (ms.date November 18, 2026). Microsoft Learn (Power Platform). https://learn.microsoft.com/en-us/power-platform/admin/advanced-connector-policies (S)
12. Cross-tenant inbound and outbound restrictions (tenant isolation). Microsoft Learn (Power Platform). https://learn.microsoft.com/en-us/power-platform/admin/cross-tenant-restrictions (S)
13. Data policies for managed environments. Microsoft Learn (Power Platform). https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-data-policies (S)
14. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 4 "DLP for Fabric and Power Platform". Video: B6rwvw_huPQ "Data Loss Prevention Policies for Fabric and Power Platform" (21:52). Summary and German transcript in repo data were used. The video opens with an event promotion for January 2027; not mentioned in the article. Its statements on "DLP policies" (now "data policies"), missing ACP and Fabric item coverage are flagged in the text. Its unsourced claim about research on leak channels is flagged as opinion.
- Boundaries: the Power Platform course article `power-platform-managed-environments` covers environments, routing and the Managed Environments license; linked twice, not repeated. Unit 5 covers DLP for Copilot; unit 3 labels; unit 2 classifiers; unit 18 DSPM. Microsoft 365 DLP for Exchange/SharePoint/OneDrive is assumed knowledge and linked to a blog post.
- Source access: [1] and [6], [7], [14] were opened with WebFetch on learn.microsoft.com. Because the shared web fetch budget ran out, [2], [3], [4], [5], [8], [9], [10], [11], [12], [13] were read today from Microsoft's public documentation source files on GitHub (MicrosoftDocs/fabric-docs and MicrosoftDocs/power-platform, main branch), which publish to the Learn URLs listed. Dates given are the `ms.date` values in those files. An editor should open the Learn pages once to confirm nothing differs.
- Our recommendations, not Microsoft statements: the two-engine framing, the week plan (built on Microsoft's ACP migration steps [11]), both worked examples (illustrative companies and numbers), the "leak path" table.
- Volatile, recheck: endpoint filtering preview [10]; ACP coverage of custom and HTTP connectors (planned) [11]; agent access channels and authentication for agents preview [11]; supported Fabric item types [1].

## Review log

### Round 1: draft 2026-12-04

- Draft written from course data, the video summary and German transcript of B6rwvw_huPQ, and 14 Microsoft sources opened or read today (see source access note).
- Internal links: course page (3x), units 3 and 5 (previous, next), units 2, 7, 18; Power Platform course article `power-platform-managed-environments` (file exists in `imports/courses/en/`); blog posts `create-dlp-policy-step-by-step-an-essential-guide-for-microsoft-365` and `power-automate-flow-suspended-dlp-violation-find-the-policy` (keys present in `data/sidebar_related.json`); entity `mirko-peters`. Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,577 after trimming a 5,177-word first pass.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Fabric restrict access: [1] (Learn, WebFetch today, last updated July 22, 2026) lists it as one of three supported actions with no preview label, and [2] has none either. Removed "(preview)" in the actions list and the limits section. Item types, advanced-classifier gap, service principal gap, capacity consumption and China North rechecked in [1]; all as stated.
- Endpoint filtering: still titled "Connector endpoint filtering (preview)" with a preview banner [10]. Kept.
- Copilot Studio agent settings: [11] still marks agent access channels and authentication for agents as preview (knowledge sources for agents too). Kept.
- GitHub-read sources: Learn fetches were exhausted again, so [2], [3], [4], [5], [8], [9], [10], [11], [12], [13] were re-downloaded today from raw.githubusercontent.com (MicrosoftDocs/fabric-docs and MicrosoftDocs/power-platform, main) and compared with the writer's copies: identical. Spot checks: admin license list incl. Purview capacities, 1 to 500 instances, auto-allowed overrides [2]; protection policy limits and label-issuer exception [4]; nonblockable list [8]; custom connector Ignore default [9]; ACP certified-only, MCP server blocking, mixed mode, Status Applied, design-time rollout [11]; Azure DevOps tenant isolation issue [12]. All as stated. Microsoft Learn pages themselves were not reopened for these ten; Round B may confirm one or two.
- Consistency: Fabric and label licensing match unit 3.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: the short answer separates Purview DLP for Fabric from Power Platform data policies and ACP before the first H2; no change needed. Keyword in H1, SEO title, short answer and H2s; 5 FAQs; course page linked twice; previous (unit 3) and next (unit 5) links correct; meta lengths 54/141 correct.
- Expert view: no wrong or misleading claims found; the two-engine framing, nonblockable connector gap, ACP data group gap and service principal refresh gap are the points practitioners miss most and are covered. No edits to the article body.
- The Learn pages for the ten GitHub-read sources could not be reopened (hourly WebFetch limit reached). Word count (`wc -w`, H1 to end of conclusion): 4,570.
