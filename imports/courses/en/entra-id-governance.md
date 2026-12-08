# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Entra ID Governance: Reviews, Packages, Workflows (59 characters) |
| Meta description | How Microsoft Entra ID Governance works in practice: access packages, access reviews, lifecycle workflows, P2 vs Governance licensing and guest billing. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/` |
| Main keyword | Microsoft Entra ID Governance |
| Search intent | Informational and practical: "What is Microsoft Entra ID Governance, what do I get with P2 versus the Governance license, and how do I set up access packages, access reviews and lifecycle workflows so people actually complete them?" Audience: identity admins, security engineers and IT leads who own joiner, mover and leaver processes |
| Secondary keywords | Entra ID Governance licensing, Entra ID P2 vs ID Governance, entitlement management access packages, Entra access reviews, lifecycle workflows joiner mover leaver, guest governance billing MAU, inactive user access review, identity governance dashboard |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,588 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Entra ID Governance access reviews entitlement management lifecycle workflows guide". Page one is almost entirely Microsoft: the Learn overview "What is Microsoft Entra ID Governance?", the operations reference guide, the deployment guide for employee access, Microsoft Learn training modules and the microsoft.com product page.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "What is Microsoft Entra ID Governance?" | official scenario model (identity, access and privileged access lifecycle), links to every feature | no order of work, no design rules, licensing only by include table |
| Learn operations reference guide | checklists for ongoing operations | assumes a running deployment, no starting point |
| Learn training modules | exam-style feature descriptions | no licensing split, no guest billing, no failure modes |
| microsoft.com product page | positioning and pricing link | marketing level, no admin paths |

**Gaps this article fills:** Nobody puts the three building blocks (access packages, access reviews, lifecycle workflows) into one design with the licensing line drawn clearly between Entra ID P2 and the Governance add-on, and nobody explains why reviews fail in practice. This article gives a feature-by-license table as of December 2026, the guest billing model, real admin paths, the settings that decide whether governance protects you or silently fails, a worked example and a 60-day rollout. Privileged Identity Management has its own unit in this course and is only referenced here.

---

# Microsoft Entra ID Governance: Access Packages, Access Reviews and Lifecycle Workflows in Practice

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Microsoft Entra ID Governance is the set of Entra features that decides who should have access to what, for how long, and proves it to auditors. It covers three areas: the identity lifecycle (joiners, movers, leavers), the access lifecycle (access packages and access reviews) and privileged access (PIM) [1]. Entra ID P2 already includes PIM plus the core of access reviews and entitlement management; the Microsoft Entra ID Governance add-on (or Entra Suite) adds lifecycle workflows, automatic assignment policies, inactive-user reviews and machine learning help for reviewers, as of December 2026 [2]. Guests are billed separately per monthly active user with an Azure subscription [3].

> **Key takeaways**
> - Governance covers three lifecycles: identities, access and privileged access [1].
> - P2 is not "governance light". It includes PIM, access packages with approvals and expiration, and recurring access reviews. Microsoft says no new identity governance features will be added to P2 [2].
> - Lifecycle workflows, automatic assignment policies, manager requests on behalf of employees and inactive-user reviews need the Governance add-on, Entra Suite or Microsoft 365 E7, as of December 2026 [2].
> - Users do not need a Governance license assigned, but you need enough licenses for every member user in scope [2].
> - Guests are billed only in months in which they have a governance action, once per guest per month, through a linked Azure subscription [3].
> - The settings that decide success are boring ones: a real owner, what happens when reviewers do not respond, and how many names land in one review [7].

> **About this unit:** This is unit 17 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [just-in-time admin roles with PIM](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/). This unit covers everything around normal, non-admin access: packages, reviews and lifecycle automation. The next unit covers [permissions across clouds and the retirement of Entra Permissions Management](https://www.m365.fm/learn/course/identity-access-professional/entra-permissions-management/).

## Why identity governance fails without design

The video for this unit, "Why Your Entra ID Governance is Failing (and How to Fix It)", makes one argument for 90 minutes: governance does not fail because features are missing. It fails because the model assumes people will behave. Owners are assumed to review carefully, managers are assumed to remember to remove access, and someone is assumed to notice when a contractor leaves. In real tenants those assumptions break.

The video's example: a manager with a full calendar gets a review email for twelve people and no idea what half of the permissions do. So the manager clicks approve, because that makes the email go away. That is a design problem, not a people problem.

The video offers three rules that are worth keeping because they map directly onto settings in Entra:

1. **Ownership must be real.** Every access package, group and role needs a named person with authority, not a shared mailbox and not a team that no longer exists.
2. **Defaults must be safe.** Decide what happens when nobody acts. If the default approves, silence becomes permission. If the default removes, silence can stop production.
3. **Every task must be small enough to finish.** A review with 400 names is a wall, not a task.

The second idea is the move from "access as cleanup" (let access pile up, then run a big annual review) to "access as lifecycle", where access changes when someone joins, moves or leaves. Microsoft frames it the same way: governance balances productivity and security and automates the identity lifecycle from HR signals [1].

## What Microsoft Entra ID Governance covers

Microsoft describes Entra ID Governance as helping organizations answer four questions, for access across services and applications both on premises and in clouds [1]:

- Which identities should have access to which resources?
- What are those identities doing with that access?
- Are there organizational controls in place for managing access?
- Can auditors verify that the controls are working effectively?

It groups the features into three scenarios for employees, partners and vendors, plus extra scenarios for AI agents [1]:

| Scenario | Problem it solves | Main features |
|---|---|---|
| Identity lifecycle | Create, change and remove identities when people join, move and leave | HR-driven inbound provisioning (for example Workday, SuccessFactors), lifecycle workflows, automatic assignment policies, provisioning to apps via SCIM, LDAP and SQL [1] |
| Access lifecycle | Grant access through a request and approval process, and take it away again | Entitlement management (access packages), access reviews, separation of duties checks [1] |
| Privileged access lifecycle | Keep admin rights just in time and audited | Privileged Identity Management, covered in unit 16 [1] |

In the Microsoft Entra admin center everything sits under **ID Governance**. The Identity Governance dashboard is the starting point and is available from Entra ID P1 upwards [2].

A useful model from the video: governance has a **decision** part (should this person have this access, for how long, who decides?) and an **orchestration** part (accounts enabled, groups updated, managers notified). Access reviews are mostly decisions, lifecycle workflows are mostly orchestration, access packages are both.

## Licensing: P2 versus the Governance add-on (as of December 2026)

Licensing decides your design more than any other factor. Microsoft's licensing page lists these products for governance [2]:

- **Microsoft Entra ID P1**, standalone or in Microsoft 365 E3, E5, E7 and Business Premium.
- **Microsoft Entra ID P2**, standalone or in Microsoft 365 E5 or E7.
- **Microsoft Entra ID Governance**, an add-on that needs an active product with Entra ID P1 or P2 in the tenant. There is a cheaper "Step Up for Microsoft Entra ID P2" version for tenants that already have P2, plus frontline worker and government versions.
- **Microsoft Entra Suite**, which bundles Private Access, Internet Access, ID Governance, ID Protection and Verified ID. Its governance part has the same capabilities as the standalone Governance product.
- **Microsoft 365 E7**, which includes all ID Governance features through the Entra Suite and Agent 365.

Microsoft's Entra pricing page lists Microsoft Entra ID Governance at $7.00 and Microsoft Entra Suite at $12.00 per user per month, paid yearly, as of December 2026 [10]. Step Up pricing comes from your partner.

### Feature split

The table below is a simplified extract of Microsoft's feature-by-license table [2]. "Gov" means Microsoft Entra ID Governance, Entra Suite or Microsoft 365 E7.

| Capability | P1 | P2 | Gov |
|---|:-:|:-:|:-:|
| Identity Governance dashboard | Yes | Yes | Yes |
| HR-driven and API-driven provisioning | Yes | Yes | Yes |
| Privileged Identity Management, PIM for Groups | No | Yes | Yes |
| Access packages: self-request, approvals, multi-stage approval, expiration | No | Yes | Yes |
| Access packages: groups, Teams, apps, SharePoint sites | No | Yes | Yes |
| Separation of duties (incompatible packages) | No | Yes | Yes |
| My Access portal | No | Yes | Yes |
| Access reviews of groups, apps and roles (P2 core features) | No | Yes | Yes |
| Review decision helpers for inactive users (mixed scope) | No | Yes | Yes |
| Access reviews scoped to inactive users only | No | No | Yes |
| Machine learning assisted reviews (user-to-group affiliation) | No | No | Yes |
| Catalog access reviews | No | No | Yes |
| Lifecycle workflows | No | No | Yes |
| Automatic assignment policies | No | No | Yes |
| Managers request on behalf of employees | No | No | Yes |
| Sponsors as approvers (from the user profile), mark guest as governed | No | No | Yes |
| Custom extensions (Logic Apps) in entitlement management | No | No | Yes |
| Verified ID, ID Protection and Insider Risk integration in access packages | No | No | Yes |
| Entra roles and PIM for Groups eligibility in access packages | No | No | Yes |
| Inactive guest accounts report | No | No | Yes |

Three facts from the same page matter for budget talks [2]:

- **No new governance features for P2.** "All currently Generally Available features in Microsoft Entra ID P2 will remain, but no new Identity Governance & Administration (IGA) features or capabilities will be added to the Microsoft Entra ID P2 SKU."
- **Count, not assignment.** Users do not need a Governance license assigned, but "there needs to be as many licenses to include all member users in scope of, or who configures, the Identity Governance features." That includes reviewers.
- **Prerequisite must stay active.** If the P1 or P2 prerequisite is missing or expires, governance scenarios might not work as expected.

To see what your tenant has, sign in to the Microsoft Entra admin center as at least License Administrator, go to **Billing > Licenses > Licensed features**, and check **All products** [2]. A Global Administrator can start a Governance trial in the Microsoft 365 admin center under **Billing > Purchase services** by searching for "Microsoft Entra ID Governance" [2].

The video draws the same line and warns that Microsoft moves features between tiers, so recheck the table before each renewal.

### Guest billing works differently

Guests are not counted like employees. Microsoft Entra ID Governance uses Monthly Active User (MAU) billing for users with userType Guest, and it needs a linked Azure subscription [3]. The key rules [3]:

- A guest is billed in a month only if they have **one or more governance actions** that are exclusive to the Governance license in that month. P2 actions are not billed and do not need the Azure subscription.
- Each guest is billed **once per month**, no matter how many governance actions they have.
- A guest who was auto-assigned access in an earlier month and has no new action is not billed again.
- Billable actions include auto-assignment policies, a lifecycle workflow run for a guest, an inactive-user access review that includes the guest, machine learning assisted reviews, catalog reviews, sponsor approvals and marking a guest as governed.
- Guests from tenants in the same multitenant organization do not add to the meter.

You can find billable actions in the audit log: they carry TargetUserType Guest and GovernanceLicenseFeatureUsed True [3].

**Outdated or unclear in the video:** the video says guest governance includes a free monthly allowance of active users before charges start. Microsoft's guest licensing FAQ says there is no free tier: governance billing applies even to guests within the first 50,000 External ID MAU [3]. Do not plan on a free tier for guest governance. Check the Azure pricing page for the current per-MAU price.

## Access packages in entitlement management

Entitlement management is "an identity governance feature that enables organizations to manage identity and access lifecycle at scale, by automating access request workflows, access assignments, reviews, and expiration" [4]. The core object is the **access package**: a bundle of the resources and roles a person needs for a project or task [4].

An access package can contain [4]:

- Membership of Entra security groups
- Membership of Microsoft 365 Groups and Teams
- Assignment to enterprise applications (SaaS and custom apps with single sign-on or provisioning)
- Membership of SharePoint Online sites
- API permissions for agents with agent IDs or service principals
- SAP IAG business roles (preview)

Through groups you can reach almost anything else: group-based licensing for Microsoft 365 licenses, Azure role assignments for a group, or Entra roles through role-assignable groups [4].

Each access package has one or more **policies**. A policy defines who can request, who approves, and how long the assignment lasts before it expires [4]. For external users, you can name **connected organizations**. When someone from such an organization requests access and is approved, Entra invites them as a B2B guest automatically. When their last assignment expires, their guest account can be removed [4].

### Admin path: create your first access package

1. Sign in to the Microsoft Entra admin center as at least Identity Governance Administrator. Catalog owners and access package managers can also create packages in their catalogs [5].
2. Go to **ID Governance > Entitlement management > Access package** and select **New access package** [5].
3. On **Basics**, enter name and description and pick a **catalog**. Every access package lives in a catalog; without a choice it goes into the General catalog. You cannot move a package to another catalog later, so pick the right one now [5].
4. On **Resource roles**, add the groups, Teams, apps and SharePoint sites with the role (for example Member). For dynamic groups you can only choose the Owner role [5].
5. On **Requests**, create the first policy: who can request (users in your directory, connected organizations, or nobody for admin-only assignment), the approval stages and approvers, and any questions for the requester [5].
6. On **Lifecycle**, set expiration and, if needed, an access review of the assignments.
7. On **Review + create**, select **Create**. Leave **Hidden** at No if everyone in scope should see the package in the My Access portal [5].

### Design rules for packages

- **One package per business need.** "Sales EMEA onboarding" with a Team, a site and the CRM app beats three packages.
- **Catalog per owner.** Each department gets its own catalog with a named owner.
- **Always expire.** Set an assignment duration (for example 180 days for employees, 90 days for guests) and let people extend. Expiration is a P2 feature [2].
- **Approval with a fallback.** Use alternate approvers in multi-stage approval so a request does not die in a holiday inbox [2].
- **Separation of duties.** Mark packages as incompatible where one person must not hold both, for example "create vendor" and "approve payment" [2].
- **Automate the boring cases.** With the Governance license, automatic assignment policies add and remove access based on attributes such as department, without a request at all [1][2].

## Access reviews that people actually finish

Access reviews let you review "group memberships, access to enterprise applications, and role assignments" regularly so that only the right people keep access [6]. You create them in four places, depending on what you review: Access reviews, Enterprise applications, PIM (for roles), and entitlement management (for access package assignments) [6]. Reviews can recur weekly, monthly, quarterly or annually [6].

The most common case is guests in groups, because guest access is rarely driven by HR data [6].

### Admin path: create a review of a group or app

1. Go to **ID Governance > Access Reviews** and select **New access review** [7].
2. Choose what to review: Teams and groups, or applications. Select the scope, for example all Microsoft 365 groups with guest users, or one specific group [7].
3. Choose who is in scope: all users or guests only. With the Governance license you can scope a group review to **Inactive users (on tenant level)** and set **Days inactive** up to 730 days. Users created more recently than that period are ignored so they can sign in at least once [7].
4. Choose reviewers: group owners, managers, selected users, or users reviewing their own access. Multi-stage reviews let, for example, the manager decide first and the resource owner second [7].
5. Set **Duration (in days)** and **Review recurrence**. The recurrence must be at least as long as the total duration [7].
6. Configure **Upon completion settings** (see below), then name the review and create it.

A detail that surprises reviewers: a review takes a snapshot of access at the start. Changes made during the review show up only in the next cycle [7].

### The four settings that decide success

| Setting | Options | Recommendation |
|---|---|---|
| Auto apply results to resource | On or off | On. Without it, denied users keep access until someone applies results manually [7] |
| If reviewers don't respond | No change, Remove access, Approve access, Take recommendations [7] | "Take recommendations" for guests and low-risk groups; "No change" plus escalation for business critical apps |
| Action on denied guest users | Remove membership only, or block sign-in for 30 days then remove from tenant [7] | Block and remove for guest-only reviews of collaboration groups |
| Reviewer decision helpers | Recommendations such as "No sign-in within 30 days" [7] | Always on, so reviewers see who is inactive |

Microsoft adds a warning that you should take seriously: if **If reviewers don't respond** is set to Remove access or Take recommendations and **Auto apply** is on, "all access to this resource could potentially be revoked if the reviewers fail to respond" [7]. Pick the default per resource, not once for the whole tenant.

### Design rules for reviews

- **Small batches.** Review per group or per app, not "all users in the tenant". The video's rule: 400 names is a wall.
- **Right reviewer.** Managers know people, owners know resources. Use multi-stage if you need both.
- **Inactive users first.** An inactive-users review (Governance license) gives reviewers an easy list where "deny" is almost always right [2][7].
- **Short duration, real follow-up.** 14 days with reminders works better than 30 days that everyone ignores.
- **Do not review what you can automate.** If HR data can drive the change, use a lifecycle workflow instead of asking a manager every quarter [6].

## Lifecycle workflows: joiner, mover, leaver

Lifecycle workflows (LCW) manage users across the three phases of their time with an organization: **joiner**, **mover** and **leaver** [8]. A workflow has **tasks** (what to do) and **execution conditions** (who and when) [8]. Microsoft's own example: send the manager an email seven days before the employeeHireDate of new employees. Task: send email. Scope: new employees. Trigger: seven days before employeeHireDate [8].

The supported scheduled triggers are attribute changes, group membership change, time based attribute and sign-in inactivity [9]. Built-in tasks include generating a Temporary Access Pass, sending welcome and other emails, removing users from all groups or Teams, assigning or removing access packages, and disabling or deleting accounts [8][11]. Custom task extensions call Logic Apps for anything else [8].

Two operational details cause most "it did not run" tickets:

- **Scheduling is off by default.** New workflows are enabled, but scheduling must be turned on manually. Once on, the workflow is evaluated at an interval set in workflow settings, by default every three hours [9]. You can also run a workflow on demand for selected users [9].
- **Data quality is the trigger.** As the video stresses, department, manager, employee type and the hire and leave dates drive everything. A wrong hire date sends the welcome email on the wrong day; a missing leave date means nobody is offboarded.

Limits as of December 2026: Microsoft's licensing page states up to 50 workflows per tenant [2], while the lifecycle workflows overview states 100 [8]. Both allow up to 100 custom task extensions. Plan with the lower number until Microsoft aligns the pages.

Lifecycle workflows need the Governance license for member users, and a workflow run for a guest is a billable guest action [2][3].

### Starter set of workflows

| Workflow | Trigger | Key tasks |
|---|---|---|
| Pre-hire | Time based: 7 days before employeeHireDate | Email manager, generate Temporary Access Pass and send it to the manager |
| Day one | Time based: on employeeHireDate | Enable account, add to department Team, assign onboarding access package |
| Mover | Attribute change: department | Remove old department access packages, assign new ones, notify new manager |
| Leaver (last day) | Time based: on employeeLeaveDateTime | Disable account, remove from all groups and Teams, remove access packages |
| Leaver (cleanup) | Time based: 30 days after leave date | Delete account, notify manager |
| Inactive accounts | Sign-in inactivity | Notify manager, then disable |

## Worked example: a 1,200-person company with guests

**Situation.** A manufacturing company with 1,200 employees on Microsoft 365 E5 (so Entra ID P2) and about 600 guest accounts from suppliers. An audit found 140 guests who had not signed in for a year, and two former project managers who still had access to the supplier portal app.

**Decision on licensing.** P2 already covers PIM, access packages with expiration and basic access reviews [2]. The company wants lifecycle workflows for leavers and inactive-guest reviews. It buys the Governance Step Up for P2 for the member users in scope and links an Azure subscription for guest billing [2][3].

**Weeks 1 to 2: data and owners.** HR fills hire date, leave date, department and manager for all employees (37 records without manager are fixed). Each department gets a catalog with a named owner.

**Weeks 3 to 4: guests.**

- A connected organization is created for each of the 12 main suppliers.
- One access package "Supplier portal" per supplier, with approval by the internal sponsor and a 90-day expiration [4].
- An access review of all Microsoft 365 groups with guests runs once, guests only, inactive users only with 180 days inactive, "If reviewers don't respond: Take recommendations", denied guests blocked for 30 days then removed [7]. 131 of the 140 inactive guests are removed; 9 are confirmed by owners.

**Weeks 5 to 8: leavers and movers.**

- Leaver workflow on the leave date: disable account, remove groups and access packages. Cleanup workflow after 30 days.
- Mover workflow on department change. Scheduling switched on and checked after the first three-hour cycle [9].

**Result after 60 days.** No guest older than 90 days without a renewed assignment, leavers lose access on their last day, and the auditor gets review history and workflow history instead of a spreadsheet with a column of "approved".

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Designing for features you have not licensed | The leaver process exists on paper but lifecycle workflows are not available | Check the feature table and the Licensed features page before design [2] |
| One huge tenant-wide review | Reviewers approve everything to clear the email | Small reviews per group or app, inactive users first |
| "If reviewers don't respond: Approve access" everywhere | Silence becomes permission | Choose the default per resource [7] |
| "Remove access" plus auto apply on a business critical app | One missed review locks out a department | No change plus escalation for critical apps [7] |
| Lifecycle workflow created but not scheduled | Nothing happens on the hire or leave date | Turn on scheduling and check the run history [9] |
| Assuming guests are covered by employee licenses | Surprise Azure bill or governance features not working for guests | Link an Azure subscription and watch billable actions in the audit log [3] |

## Limits and things to watch (as of December 2026)

- Microsoft states no new governance features will be added to P2. New capabilities, including agent identity governance, appear in the Governance add-on, Entra Suite, Agent 365 or Microsoft 365 E7 [2].
- Several capabilities are still preview: Entra roles in access packages, SAP IAG business roles, access reviews of PIM for Groups and some My Access features [2][4].
- Access packages cannot be moved between catalogs [5]. Inactive-only review scope goes up to 730 days [7].
- Guest billing applies only to userType Guest. B2B users brought in as members, or guests from a multitenant organization, do not count [3].

## FAQ

### What is Microsoft Entra ID Governance?

A set of Entra features to manage the identity lifecycle, the access lifecycle and privileged access. It answers who should have access, what they do with it, which controls exist and whether auditors can verify them [1]. The main tools are entitlement management (access packages), access reviews, lifecycle workflows and PIM.

### Is Entra ID Governance included in Entra ID P2?

Partly. P2 includes PIM, access packages with approvals and expiration, separation of duties and core access reviews. Lifecycle workflows, automatic assignment policies, inactive-only reviews, machine learning assisted reviews and catalog reviews need the Microsoft Entra ID Governance add-on, Entra Suite or Microsoft 365 E7, as of December 2026 [2].

### Do I have to assign Entra ID Governance licenses to every user?

No assignment is needed, but you must own enough licenses for all member users in scope of the governance features, including the people who configure them and reviewers [2].

### How are guests licensed for Entra ID Governance?

Through monthly active user billing with a linked Azure subscription. A guest is billed once in a month in which they have at least one Governance-only action, such as an auto-assignment, a lifecycle workflow run or an inactive-user review. P2 actions are not billed [3].

### How much does Microsoft Entra ID Governance cost?

Microsoft's pricing page lists Microsoft Entra ID Governance at $7.00 and the Microsoft Entra Suite at $12.00 per user per month, paid yearly, as of December 2026. Tenants with P2 can buy a cheaper Step Up version through a partner. Guests are billed separately per monthly active user [2][3][10].

### What happens if reviewers don't respond to an access review?

You choose: no change, remove access, approve access, or take the system's recommendations. With auto apply on, the result is applied at the end of the review. Microsoft warns that "Remove access" or "Take recommendations" with auto apply can revoke all access to a resource if nobody responds [7].

### What is the difference between access packages and lifecycle workflows?

Access packages decide and grant access to bundles of resources, with requests, approvals and expiration [4]. Lifecycle workflows run tasks automatically at joiner, mover and leaver events based on HR attributes, and they can assign or remove access packages as one of those tasks [8].

## Conclusion and next steps

Microsoft Entra ID Governance is not one switch. It is a decision layer (access packages and reviews) and an orchestration layer (lifecycle workflows and provisioning) on top of clean identity data. P2 gives you a solid start with PIM, access packages and reviews. The Governance add-on turns governance from a reminder-driven process into an event-driven one. Guests follow their own monthly billing model. Whatever you license, the settings that matter most are ownership, the default when nobody acts, and the size of each task.

Start this week:

1. Check **Billing > Licenses > Licensed features** and compare it with the feature table above.
2. Fix the four attributes that drive everything: hire date, leave date, department and manager.
3. Name a catalog owner for each department and build one access package with expiration.
4. Run one guests-only access review with recommendations and auto apply.
5. If you have the Governance license, build and schedule one leaver workflow.

For admin roles, go back to [unit 16 on PIM](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/). For the sign-in side that governance does not replace, see [unit 8 on Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/), and for guests and partners see [unit 20 on External ID and Verified ID](https://www.m365.fm/learn/course/identity-access-professional/entra-external-id-verified-id/). Next, continue with [unit 18 on permissions across clouds](https://www.m365.fm/learn/course/identity-access-professional/entra-permissions-management/). Glossary entries on m365.fm: [Entra ID Governance](https://www.m365.fm/entity/entra-id-governance/), [entitlement management](https://www.m365.fm/entity/entitlement-management/), [access reviews](https://www.m365.fm/entity/access-reviews/), [identity lifecycle](https://www.m365.fm/entity/identity-lifecycle/), [guest access](https://www.m365.fm/entity/guest-access/) and [least privilege](https://www.m365.fm/entity/least-privilege/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages marked "source" were read from the official MicrosoftDocs/entra-docs repository on GitHub (the source of the Learn page); dates are the ms.date of that source.

1. What is Microsoft Entra ID Governance? (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-overview (S, source)
2. Microsoft Entra ID Governance licensing fundamentals (ms.date July 29, 2026; feature table include dated March 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/licensing-fundamentals (S, source)
3. Microsoft Entra ID Governance licensing for guest users (ms.date September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/microsoft-entra-id-governance-licensing-for-guest-users (S, source)
4. What is entitlement management? (ms.date November 25, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview (S, source)
5. Create an access package in entitlement management (ms.date August 25, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-create (S, source)
6. What are access reviews? (ms.date March 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview (S, source)
7. Create an access review of groups and applications (ms.date March 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/create-access-review (S, source)
8. What are lifecycle workflows? (ms.date November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows (S, source)
9. Lifecycle workflows overview (understanding lifecycle workflows; ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/understanding-lifecycle-workflows (S, source)
10. Microsoft Entra plans and pricing (ID Governance and Entra Suite prices). Microsoft. https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing (S, opened December 8, 2026)
11. Lifecycle workflow built-in tasks (ms.date November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/lifecycle-workflow-tasks (S, source)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Entra ID Governance operations reference guide (learn.microsoft.com/entra/architecture/ops-guide-govern), governance deployment guide for employee access, Microsoft Learn training module "Describe Microsoft Entra ID Governance", microsoft.com identity governance solution page.

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 17 "Identity governance" (modules[16], guides[16] slug `entra-id-governance`). Video: 79aEkPZiWug "Why Your Entra ID Governance is Failing (and How to Fix It)" (1:33:45). No English summary in `video_seo/en.json.gz`; German transcript read in parts (thesis, three rules, licensing section, identity data section).
- Video statements checked: P2 includes PIM and core access reviews and entitlement management, Governance add-on adds lifecycle workflows and advanced reviews: confirmed by [2]. Guest "free monthly allowance": not supported by [3]; flagged in text as outdated or unclear. Sponsor segment of the video not used.
- Boundaries: PIM is unit 16 and only referenced. External ID and Verified ID are unit 20. Conditional Access is unit 8.
- Conflict in Microsoft sources: lifecycle workflow limit 50 [2] versus 100 [8]; both stated in text.
- Built-in lifecycle workflow task names confirmed in [11].
- Our recommendation, not from a source: design rules, 14-day review duration, guest expiration of 90 days, starter workflow set, worked example (illustrative company), common mistakes table.
- Volatile: licensing split between P2 and Governance, guest MAU billing, Entra Suite price, preview features. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of 79aEkPZiWug and 11 sources opened today (10 Microsoft Learn pages read via the entra-docs source on GitHub, 1 microsoft.com page via WebFetch). No source article existed for this course.
- Internal links: course page (3x), units 16 (previous), 18 (next), 8 and 20 (slugs from `artikel-slugs.txt`; written in parallel); entities entra-id-governance, entitlement-management, access-reviews, identity-lifecycle, guest-access, least-privilege, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,577.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against current entra-docs sources (licensing-fundamentals, licensing-governance include, guest licensing, lifecycle workflow pages, create-access-review) and the Microsoft Entra pricing page via WebFetch.
- Guest billing: confirmed no free tier; the guest FAQ says governance billing applies even within the first 50,000 MAU. Wording tightened in the "Outdated or unclear in the video" note [3].
- Lifecycle workflow limit: conflict still present (licensing include 50, overview 100, both with 100 custom task extensions); text unchanged.
- Prices: added ID Governance $7.00 per user per month next to Entra Suite $12.00; source [10] replaced by the Microsoft Entra pricing page. Step Up price not public.
- Confirmed: 730-day inactive scope, auto-apply warning, 30-day guest block, snapshot, three-hour scheduling default, multitenant organization exclusion, E7 inclusion.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: short answer and takeaways cover definition, P2 vs Governance split and guest billing before the first H2; no change needed.
- Added FAQ "How much does Microsoft Entra ID Governance cost?" (prices from [10], Step Up and guest billing from [2][3]); now 7 FAQs.
- Trimmed to stay under 4,600 words: shorter first takeaway (the four questions stay in the body), removed a repeated "as of December 2026" explanation and a repeated video reference, shortened the guests sentence in access reviews. H2 "Access packages: entitlement management done right" renamed to "Access packages in entitlement management".
- Checked: meta title 59, meta description 152 characters; keyword in H1, intro and H2s; course page linked 2x; prev (unit 16) and next (unit 18) links correct; no overlap with PIM unit beyond references.
- Expert check: feature table, review settings, lifecycle triggers and starter workflows are consistent with sources; no corrections needed.
- Open: word count is close to the 4,600 cap; further additions need trims.
- Word count (`wc -w`, H1 to end of conclusion): 4,588. No exam codes, no certification names, no em dashes, no YouTube links.
