# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Graph Permissions Security: Stop Privilege Creep (58 characters) |
| Meta description | Delegated vs application Graph permissions, the permissions that can take over a tenant, scoping with Selected and Exchange RBAC, and how to find creep. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/` |
| Main keyword | Microsoft Graph permissions security |
| Search intent | Practical security: "How dangerous are the Graph permissions my apps hold, how do delegated and application permissions differ in real access, and how do I find and reduce overprivileged apps?" Audience: identity and security admins, Microsoft 365 admins, app owners |
| Secondary keywords | delegated vs application permissions, Microsoft Graph least privilege, high privilege Graph permissions, Sites.Selected, RBAC for Applications Exchange Online, overprivileged apps, app governance, Microsoft Graph activity logs, privilege creep |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,066 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Graph permissions security delegated vs application least privilege". Page one is almost entirely Microsoft Learn: "Overview of Microsoft Graph permissions" in many locales, plus the permissions reference. Searches around app governance and OAuth app abuse bring up Microsoft Defender for Cloud Apps documentation, Microsoft's Midnight Blizzard guidance and vendor write-ups of that incident (Wiz, Cloud Security Alliance).

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Overview of Microsoft Graph permissions" | authoritative definitions, naming pattern, "permissions to use with caution" | developer view; no tenant review routine, no escalation paths, nothing on Exchange RBAC or monitoring |
| Defender for Cloud Apps app governance pages | overprivileged detection, hygiene controls | product-centric, assume the license, no link to permission design |
| Vendor analyses of Midnight Blizzard | real attack chain | one incident, not a repeatable admin process |

**Gaps this article fills:** It connects the permission model to the attack surface. It explains effective access for delegated and application permissions, names the Graph permissions that can lead to full tenant takeover, shows the three ways to scope application access (Selected scopes, Exchange RBAC for applications, resource-specific consent), and gives a review routine with the tools Microsoft offers as of December 2026. Scripted inventory with Microsoft Graph PowerShell is covered in a separate article and only linked here.

---

# Microsoft Graph Permissions Security: Delegated vs Application Access and Privilege Creep

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Graph permissions decide what an app can read and change in your Microsoft 365 tenant. Delegated permissions let an app act for a signed-in user and never reach beyond what that user can access. Application permissions let an app act on its own and reach everything the permission covers, across the whole tenant [1]. Securing Graph means three things: grant the smallest permission that works, scope application access to specific sites or mailboxes where you can, and review grants regularly, because unused and oversized permissions pile up quietly [4].

> **Key takeaways**
> - Delegated access is the overlap of the app's permissions and the user's own rights. Application access is the full permission, for every user and every site [1].
> - A few Graph permissions are takeover paths, not data permissions: `RoleManagement.ReadWrite.Directory`, `AppRoleAssignment.ReadWrite.All` and `Application.ReadWrite.All` can lead to more privilege [2][7].
> - Microsoft defines an overprivileged app as one with unused or reducible permissions. Unused permissions are a horizontal, reducible ones a vertical escalation risk [4].
> - Scope application access: Selected scopes for SharePoint and OneDrive, RBAC for Applications in Exchange Online, resource-specific consent in Teams [1][8][9].
> - Exchange RBAC grants add to Entra grants. An unscoped `Mail.Read` application permission in Entra defeats any Exchange scope [9].
> - Microsoft Graph activity logs (Entra ID P1) and app governance (Defender for Cloud Apps) show what apps actually do, as of December 2026 [10][13].

> **About this unit:** This is unit 12 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [OAuth 2.0, tokens and consent](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/). This unit is about what apps hold once consent is given. The next unit covers [workload identities](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/): service principals, managed identities and how to secure their credentials.

## What Microsoft Graph permissions control

Microsoft Graph is the single API in front of most Microsoft 365 data: users and groups in Entra ID, mail and calendars in Exchange, files in SharePoint and OneDrive, chats and channels in Teams. The first video in this unit, "Graph API Simply Explained", introduces it as that one gateway. Because it is one gateway, one permission on it can be worth more than a dozen admin roles.

Microsoft says an app can get privileges in two ways: Microsoft Graph permissions, and role-based access control systems such as Microsoft Entra RBAC. "In some cases, access to data through Microsoft Graph APIs might require both" [1].

Graph permissions follow a naming pattern, `{resource}.{operation}.{constraint}` [1]:

| Part | Examples | What it tells you |
|---|---|---|
| Resource | `User`, `Group`, `Mail`, `Files`, `Sites`, `Application`, `RoleManagement` | Which data or object type |
| Operation | `Read`, `ReadWrite`, `ReadBasic`, `Send`, `Create` | What the app may do |
| Constraint | `All`, `Shared`, `OwnedBy`, `Selected`, none | How far it reaches |

Read the constraint first. `Application.ReadWrite.OwnedBy` lets an app manage only the applications it owns; `Application.ReadWrite.All` lets it manage all of them [1]. `Sites.Selected` reaches only sites you assign; `Sites.Read.All` reaches every site. The difference between those suffixes is the difference between a contained app and a tenant-wide risk.

## Delegated vs application permissions: effective access

The previous unit introduced the two permission types from the OAuth side. Here is what they mean for the data an app can actually touch.

### Delegated permissions: the overlap

With delegated permissions, "the application can't access anything the signed-in user couldn't access" [1]. Microsoft's example: an app gets `Files.Read.All` as a delegated permission for Tom. It can read all files Tom can access, because he owns them, they were shared with him, or he has rights through an RBAC system, and nothing else [1]. Microsoft sums it up: the app's privileges are "determined by the Microsoft Graph permissions that the app has been granted *and* the user's own permissions" [1].

That overlap is why delegated permissions are the safer default. But it has a catch: if the signed-in user is an admin, the app inherits a lot. A delegated `Directory.AccessAsUser.All` grant used by a Global Administrator can do almost anything that admin can do in Entra ID [1][2].

### Application permissions: the whole tenant

With application permissions, "the application can access *any* data that the permission is associated with" [1]. The application permission `Files.Read.All` reads every file in the organization. `User.ReadWrite.All` can update many user properties, "including for users assigned privileged admin roles" [1]. Microsoft calls application permissions "highly privileged" and states that "the delegated permission model is the recommended approach whenever it meets the application's requirements" [1].

Only Privileged Role Administrator and Global Administrator can consent to Graph application permissions [1]. Cloud Application Administrators and Application Administrators can grant other consents, but not Graph app roles [6].

| | Delegated | Application |
|---|---|---|
| Acts as | The signed-in user | The app itself |
| Reach | Overlap of app permission and user's rights | Everything the permission covers |
| Who can consent | User (if allowed) or admin | Privileged Role Administrator or Global Administrator for Graph [1] |
| Stored as | `oAuth2PermissionGrant` | `appRoleAssignment` [3] |
| Typical risk | Phishing a user into consent; admin users widen reach | One leaked secret or certificate exposes the tenant |

### The third path: roles and ownership

An app can also be powerful without any Graph permission. It can be assigned an Entra directory role, or made owner of the objects it manages [1]. Microsoft notes that permissions granted through Entra built-in roles "don't limit the app to calling Microsoft Graph APIs only" [1]. When you review an app, look at its Graph permissions, its directory role assignments and its ownerships together.

## The Graph permissions that deserve a red flag

Microsoft itself lists "permissions to use with caution": `Directory.AccessAsUser.All` is "the highest privileged delegated permission", `Directory.ReadWrite.All` is "second in privilege ranking", and `Directory.Read.All` is "the highest privileged read-only permission for Microsoft Entra ID resources" [1]. Beyond those, a small group of permissions does not just expose data; it lets the holder grant itself more. Descriptions below are from the Microsoft Graph permissions reference [2], the risk column is our analysis.

| Permission (application) | What Microsoft says it allows [2] | Why it is dangerous |
|---|---|---|
| `RoleManagement.ReadWrite.Directory` | Read and manage RBAC settings, "including instantiating directory roles and managing directory role membership" | Can make any account a Global Administrator |
| `AppRoleAssignment.ReadWrite.All` | Manage "permission grants for application permissions to any API (including Microsoft Graph)" | Can grant itself or another app any Graph application permission |
| `Application.ReadWrite.All` | Create, read, update and delete applications and service principals; manage app role assignments "except those exposed by Microsoft Graph" | Microsoft warns that credential-managing permissions like this one let an app "act as other entities"; it can also grant app roles for non-Graph APIs [2][7] |
| `Directory.ReadWrite.All` | Broad read and write in the directory | Second-highest directory privilege [1] |
| `Mail.ReadWrite`, `Mail.Send` | Read and write all mailboxes; "send mail as any user" | Silent mail theft and convincing internal phishing |
| `Files.ReadWrite.All`, `Sites.ReadWrite.All`, `Sites.FullControl.All` | Full access to all files or site collections | Whole document estate in one grant |

Two lessons follow:

1. **Treat the first three as Tier 0.** An app holding `RoleManagement.ReadWrite.Directory` or `AppRoleAssignment.ReadWrite.All` is as powerful as a Global Administrator. Protect its credentials and owners like one.
2. **Watch for chains.** `Application.ReadWrite.All` on a low-profile automation app is a path to every other app's permissions, because it can manage their credentials and then act as them [2]. Microsoft also notes that an app with this permission "can grant consent for any app role (except those exposed by Microsoft Graph)" [7].

Legacy Exchange permissions belong on the list too. In the Midnight Blizzard attack on Microsoft's own corporate environment, the attackers compromised "a legacy test OAuth application that had elevated access" and used it to grant themselves "the Office 365 Exchange Online full_access_as_app role, which allows access to mailboxes" [14]. Microsoft's guidance after the attack: "review any applications that hold EWS.AccessAsUser.All and EWS.full_access_as_app permissions" [14]. EWS itself is ending in Exchange Online: Microsoft began disabling it by default on October 1, 2026, and the final shutdown is planned for April 1, 2027 [16]. Until then a tenant can turn EWS back on, so a forgotten `full_access_as_app` grant can still work. Treat every remaining EWS grant as a migration item to Graph with Exchange RBAC scoping, and remove it once the app has moved.

## How quiet privilege creep happens

Nobody plans an overprivileged tenant. It grows. Microsoft defines the problem precisely [4]:

- **Unused permission:** granted but never called. Example: a OneDrive file viewer that also holds `Calendars.Read`. Risk: *horizontal* privilege escalation, because an attacker who exploits the app can reach data the app never needed.
- **Reducible permission:** has a lower-privileged counterpart that still works. Example: a profile viewer with `User.ReadWrite.All` instead of `User.Read.All`. Risk: *vertical* privilege escalation.

Any app with either kind is overprivileged [4]. In practice, creep comes from a few repeating patterns:

| Pattern | What it looks like | Fix |
|---|---|---|
| "Just make it work" | Developer adds `Directory.ReadWrite.All` because the smaller permission returned 403 once | Look up the least-privileged permission per API call [4] |
| Temporary access that stays | Migration tool gets `Sites.FullControl.All` for a weekend, keeps it for two years | Expiry date in the request, review after the project |
| Feature removed, permission kept | App no longer sends mail but still holds `Mail.Send` | Remove permissions with no matching API calls [4] |
| Vendor update asks for more | A new version requests extra scopes; someone approves without reading | Re-evaluate each new permission like a new app |
| Owner left | No one knows what the app does, so no one dares to touch it | Require a named owner and a backup owner |
| Agents and flows | A maker's flow or bot uses broad Graph access and keeps running after they leave | Own identity per agent, owner, lifecycle |

The last pattern is the theme of the third video in this unit, "How Copilot, Power Automate, and Graph Permissions Quietly Expand Your Attack Surface". It describes a Power Automate flow, built by a project manager, that uses delegated Graph access to scan calendars and later posts results to a third-party bot through a webhook. The manager leaves, and the flow keeps running: the video calls it a "ghost service account that never sleeps". The fix it proposes is an Entra agent identity per agent, a human sponsor, scoped permissions and logging. Microsoft Entra Agent ID became generally available in April 2026, and lifecycle policies now check whether each agent has a sponsor and is still active [15]. One statement in the video needs care: it recommends "app roles instead of delegated Graph". Application permissions give an agent its own auditable identity, but they are tenant-wide unless you scope them as shown below. Microsoft's own guidance still prefers delegated permissions when they meet the need [1]. The video also cites shadow IT at 30 to 40 percent of IT budgets; we could not verify that figure.

## Scope application access instead of granting the whole tenant

When an app really needs to run without a user, you still do not have to give it every site or every mailbox. Microsoft offers three scoping models.

### Selected scopes for SharePoint and OneDrive

`Sites.Selected` started as a way to limit an app to specific site collections. Microsoft has extended the model to lists, list items, folders and files [8]:

| Scope | Reach [8] |
|---|---|
| `Sites.Selected` | Specific site collections |
| `Lists.SelectedOperations.Selected` | Specific lists |
| `ListItems.SelectedOperations.Selected` | Specific list items, files or folders |
| `Files.SelectedOperations.Selected` | Specific files or library folders |

Selected scopes need three things before access works: consent for the scope in Entra ID, an explicit permission on the resource (with the role `read`, `write`, `owner` or `fullcontrol`), and a token that carries the scope [8]. "If any of the three steps are missed, the application doesn't have access" [8]. That gives you two points of control: remove the permission on one resource, or revoke the scope consent to cut access everywhere at once [8].

Two design notes. Granting on lists, items, folders or files breaks permission inheritance, so watch SharePoint's limits for unique permissions; granting at site collection level does not [8]. And whoever assigns site-level permissions needs `Sites.FullControl.All`, because a Selected grant can include full control [8]. Keep that assigning identity separate from the app that uses the access. The PowerShell steps for Selected grants are in the [Microsoft Graph PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/) article.

### RBAC for Applications in Exchange Online

For mailboxes, Exchange Online has its own model. RBAC for Applications lets you grant an app permissions limited to a resource scope, such as a management scope (a filtered set of mailboxes) or an administrative unit [9]. Microsoft says it "replaces Application Access Policies" [9]. Key cmdlets are `New-ManagementRoleAssignment` with `-App` and `-CustomResourceScope` or `-RecipientAdministrativeUnitScope`, and `Test-ServicePrincipalAuthorization` to check what an app can reach [9].

The trap is the union rule. "The assigned permissions are a union operation on the permissions from Microsoft Entra ID and the permissions assigned in Exchange Online RBAC" [9]. Each grant works on its own. If an app keeps its `Mail.Read` application permission in Entra ID, the Exchange scope does nothing, because the Entra grant already reaches every mailbox. Microsoft's migration steps say to remove the Entra consent after assigning the scoped Exchange role [9]. Also note that `Test-ServicePrincipalAuthorization` "excludes permissions that might be granted separately in Microsoft Entra ID" [9], so a clean test result does not prove the app is scoped.

### Resource-specific consent in Teams

Resource-specific consent (RSC) lets an authorized user give an app access to one specific team or chat instead of every team in the tenant [1]. It is supported by a subset of Graph features such as Teams, chats and messages [1]. For Teams apps, RSC is the equivalent of Selected scopes.

## Find out what your apps actually hold

You cannot reduce what you have not inventoried. Use three layers.

### Layer 1: the Entra admin center

For a single app, go to **Entra ID > Enterprise apps > All applications**, select the app, then **Permissions** [5]. The **Admin consent** tab shows tenant-wide grants; the **User consent** tab shows grants by individual users or groups. You can revoke admin-consented permissions there with **Revoke permission**; user consent grants must be revoked through Microsoft Graph or PowerShell [5]. Cloud Application Administrator or Application Administrator is enough to review [5].

The portal is fine for one app and too slow for 400. For a tenant-wide list of every `appRoleAssignment` and `oAuth2PermissionGrant`, use the scripted inventory from the [Graph PowerShell article](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/) and filter on the red-flag permissions above.

### Layer 2: app governance in Defender for Cloud Apps

App governance shows which OAuth apps exist, what they hold and how they use it. Its definition of overprivileged is usage-based: "When app governance receives data that indicates that a permission granted to an application hasn't been used in the last 90 days, that application is overprivileged" [11]. It needs at least 90 days of data before it can say so. "Highly privileged" is "an internally determined category based on platform machine learning and signals" [11]. The app inventory can be filtered by permissions, last used date, publisher verification and data usage, and the app details show usage over the past 30 days [11].

App hygiene features cover unused apps, unused credentials and expiring credentials, and can disable flagged apps automatically, for example an app unused for 90 days that holds high privilege permissions [12]. Managing unused and expiring credentials needs a Microsoft Entra Workload ID Premium license [12].

### Layer 3: Microsoft Graph activity logs

Permissions show what an app *could* do. Microsoft Graph activity logs show what it *did*: "an audit trail of all HTTP requests that the Microsoft Graph service receives and processes for a tenant" [10]. You send them through diagnostic settings to Log Analytics, Azure Storage or Event Hubs [10]. Use cases Microsoft lists include seeing "all transactions made by applications and other API clients you've consented to", investigating "unexpected or suspicious privileged assignment of application permissions" and spotting extreme call volumes [10]. The logs also capture requests from AI clients, including the Microsoft MCP Server for IT Admins [10].

Combine layers 1 and 3 to find unused permissions yourself: a permission granted in Entra ID with no matching API calls in 90 days of activity logs is a removal candidate.

## A quarterly Graph permission review

A routine beats a one-off cleanup. This is our recommended checklist, built from Microsoft's least-privilege guidance [4]:

1. **Export all application permissions** on Microsoft Graph and Exchange Online, with app name, publisher, owner and last sign-in.
2. **Flag Tier 0 permissions**: `RoleManagement.ReadWrite.Directory`, `AppRoleAssignment.ReadWrite.All`, `Application.ReadWrite.All`, `Directory.ReadWrite.All`, `full_access_as_app`. Each needs a named owner and a written reason.
3. **Flag tenant-wide data permissions**: `Mail.*`, `Files.*.All`, `Sites.*.All`, `Chat.*.All` as application permissions. Ask whether Selected scopes or Exchange RBAC can replace them [8][9].
4. **Find unused permissions** with app governance or activity logs [10][11]. Remove them.
5. **Find reducible permissions**: `ReadWrite` where the app only reads, `Directory.Read.All` where `User.Read.All` would do [4].
6. **Check AllPrincipals delegated grants** from non-Microsoft apps. These apply to every user.
7. **Check directory roles assigned to service principals.** They are not visible in the Graph permissions view [1].
8. **Check ownership.** Apps without an active owner go on a disable list.
9. **Document and repeat.** Keep the list; next quarter, review only the changes and the Tier 0 apps.

## Worked example 1: a reporting tool with Sites.ReadWrite.All

A finance team runs a nightly job that writes an Excel report to one SharePoint site. The app registration holds the application permission `Sites.ReadWrite.All`, which gives it write access to every site in the tenant [2].

1. **Measure.** Activity logs show the app only calls endpoints under one site ID over 90 days [10].
2. **Redesign.** The admin adds `Sites.Selected` (application) and grants admin consent.
3. **Assign.** An admin identity that holds `Sites.FullControl.All` grants the app the `write` role on the finance site only [8].
4. **Test.** The job runs with a token that contains `Sites.Selected`. It can write to the finance site and gets access denied everywhere else.
5. **Remove.** The admin revokes `Sites.ReadWrite.All` on the **Admin consent** tab [5].

Result: the same job, with a blast radius of one site instead of the whole tenant. If the app's certificate leaks, HR and legal sites are out of reach.

## Worked example 2: an old automation app with AppRoleAssignment.ReadWrite.All

During the quarterly review, an app called "Onboarding Automation" shows up with `AppRoleAssignment.ReadWrite.All` and `User.ReadWrite.All` as application permissions. The creator left a year ago, and the app has a client secret that expires in 2028.

1. **Assess.** `AppRoleAssignment.ReadWrite.All` lets the app grant any application permission, including Graph permissions, to any app [2]. Whoever has its secret can make themselves tenant admin through a second app.
2. **Check usage.** Activity logs show calls to create users and set licenses, and no app role assignments in 90 days [10]. The permission is unused.
3. **Reduce.** The team removes `AppRoleAssignment.ReadWrite.All`, keeps a user-management permission the job really uses, rotates the secret to a certificate, and assigns a new owner.
4. **Follow up.** Credential hardening for this identity moves to the workload identity checklist in [unit 13](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/).

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Choosing application permissions because they are easier | Tenant-wide reach for a single-user feature | Delegated first, application only for unattended jobs [1] |
| Using `Directory.ReadWrite.All` as a catch-all | Second-highest directory privilege [1] | Find the least-privileged permission per call [4] |
| Scoping in Exchange RBAC but leaving the Entra grant | Union rule makes the scope meaningless [9] | Remove the Entra `Mail.*` application permission after migration |
| Reviewing only Graph permissions | Directory roles and ownership also grant power [1] | Review roles, ownerships and Exchange roles too |
| Treating a verified publisher as low risk | Verification is identity, not need | Judge each permission on its own |
| One-off cleanups | Creep returns within months | Quarterly routine with Tier 0 focus |

## Limits and licensing (as of December 2026)

- **Microsoft Graph activity logs** need a Microsoft Entra ID P1 license, Security Administrator as the least-privileged setup role, and an Azure destination you pay for; Microsoft notes data volume varies widely by tenant [10].
- **App governance** requires Microsoft Defender for Cloud Apps, standalone or in a license package [13]. Unused and expiring credential management needs Microsoft Entra Workload ID Premium [12]. Overprivileged detection needs 90 days of data [11].
- **Selected scopes** cover SharePoint and OneDrive only; item-level grants break inheritance [8].
- **RBAC for Applications** covers Exchange Online and replaces Application Access Policies; Microsoft's page gives no retirement date for the old policies [9].
- **Highly privileged** in app governance is a Microsoft-internal classification, not a published list [11]. Keep your own Tier 0 list.

## FAQ

### What is the difference between delegated and application permissions in Microsoft Graph?

Delegated permissions let an app act for a signed-in user and only reach what that user can access. Application permissions let the app act on its own and reach all data the permission covers, across the tenant [1].

### Which Microsoft Graph permissions are the most dangerous?

Permissions that grant more privilege: `RoleManagement.ReadWrite.Directory`, `AppRoleAssignment.ReadWrite.All` and `Application.ReadWrite.All`. Microsoft also flags `Directory.AccessAsUser.All`, `Directory.ReadWrite.All` and `Directory.Read.All` as permissions to use with caution [1][2].

### How do I limit a Graph app to one SharePoint site?

Grant `Sites.Selected` instead of `Sites.Read.All` or `Sites.ReadWrite.All`, then assign the app a role on that one site. Without the site assignment, the app has no access [8].

### How do I limit an app to some mailboxes?

Use RBAC for Applications in Exchange Online with a management scope or administrative unit, and remove the app's unscoped `Mail.*` permissions in Entra ID, because both grants add up [9].

### What is an overprivileged app in Microsoft Entra ID?

An app with unused permissions (granted but never called) or reducible permissions (a smaller permission would work) [4]. App governance flags permissions not used in 90 days [11].

### How can I see what a Graph app actually does?

Turn on Microsoft Graph activity logs and send them to Log Analytics. They record every Graph request in your tenant, by app and user [10].

### Is Application.ReadWrite.All a dangerous permission?

Yes. It lets an app manage the credentials of other applications and service principals, so it can act as them, and it can grant app roles for non-Graph APIs [2][7]. Treat it like a privileged admin role and prefer `Application.ReadWrite.OwnedBy` [1].

## Conclusion and next steps

Graph permissions are the real access model of Microsoft 365 apps. Delegated grants are bounded by the user; application grants are bounded only by the permission name. Most tenant risk sits in a short list: Tier 0 permissions that can grant more privilege, and tenant-wide data permissions that could be scoped to one site or a few mailboxes. Creep is normal, so the answer is a routine, not a project.

Your next steps:

1. Export every application permission on Microsoft Graph and Exchange Online.
2. Mark the Tier 0 apps and give each a named owner.
3. Replace one `Sites.*.All` or `Mail.*` application grant with Selected scopes or Exchange RBAC this month.
4. Turn on Microsoft Graph activity logs if you have Entra ID P1.
5. Put the quarterly review in the calendar.

Continue with [unit 13 on workload identities](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/), which covers the credentials behind these apps. For the consent side, revisit [unit 11 on OAuth 2.0](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/); for detection of risky sign-ins, see [unit 14 on Entra ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/). Glossary entries: [Microsoft Graph permissions](https://www.m365.fm/entity/microsoft-graph-permissions/), [least privilege](https://www.m365.fm/entity/least-privilege/), [Microsoft Graph activity logs](https://www.m365.fm/entity/microsoft-graph-activity-logs/) and [service principal](https://www.m365.fm/entity/service-principal/). All units are on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, identity, security and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Graph and Entra pages were read from their published source files (microsoftgraph/microsoft-graph-docs-contrib and MicrosoftDocs/entra-docs on GitHub), because learn.microsoft.com blocks scripted access; "ms.date" values are shown as the last update date.

1. Overview of Microsoft Graph permissions (last updated December 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/permissions-overview (S)
2. Microsoft Graph permissions reference (last updated December 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/graph/permissions-reference (S)
3. Overview of permissions and consent in the Microsoft identity platform (last updated March 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview (S)
4. Enhance security with the principle of least privilege (last updated January 6, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/secure-least-privileged-access (S)
5. Review permissions granted to enterprise applications (last updated March 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions (S)
6. Grant tenant-wide admin consent to an application (last updated March 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent (S)
7. Manage app consent policies, section "Multiple policies or authorization mechanisms to grant consent" (last updated January 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-app-consent-policies (S)
8. Overview of Selected permissions in OneDrive and SharePoint (last updated November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/permissions-selected-overview (S)
9. Role Based Access Control for Applications in Exchange Online (last updated August 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac (S)
10. Access Microsoft Graph activity logs (last updated November 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/microsoft-graph-activity-logs-overview (S)
11. Get started with app governance visibility and insights (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-visibility-insights-get-started (S)
12. Secure apps with app hygiene features (last updated August 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-secure-apps-app-hygiene-features (S)
13. App governance FAQ (last updated September 17, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-faq (S)
14. Midnight Blizzard: Guidance for responders on nation-state attack (January 25, 2024). Microsoft Security Blog. https://www.microsoft.com/en-us/security/blog/2024/01/25/midnight-blizzard-guidance-for-responders-on-nation-state-attack/ (S)
15. What's new in Microsoft Entra (last updated December 2, 2026; Agent ID platform general availability under April 2026, agent lifecycle policies). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/whats-new (S)
16. Exchange Online EWS, your time is almost up (February 5, 2026, updated October 27, 2026). Microsoft Tech Community, Exchange Team Blog. https://techcommunity.microsoft.com/blog/exchange/exchange-online-ews-your-time-is-almost-up/4492361 (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Overview of Microsoft Graph permissions" (locale variants), Wiz "Midnight Blizzard attack on Microsoft corporate environment", Cloud Security Alliance "Securing your Microsoft environment after the Midnight Blizzard attack", Microsoft Tech Community "Safeguarding your OAuth apps with app governance".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 12 "Graph permissions" ("Delegated versus application permissions and quiet privilege creep."). Videos: GVJNGGwyWlc "Graph API Simply Explained" (12:28) and fJhmNpkRdYU "Microsoft Graph Permissions: How to Secure Your M365 Data" (14:58): no English summary and no German transcript available, used by title only; their statements were not checked and are not cited in the article. 6qQFkhrPtds "How Copilot, Power Automate, and Graph Permissions Quietly Expand Your Attack Surface" (25:31): English summary and German transcript (first part) read. Flagged: "app roles instead of delegated Graph" (nuanced against [1]); "shadow IT eats 30 to 40 percent of budget" (not verified, not adopted).
- Boundaries: OAuth flows, tokens, user consent settings and illicit consent grants are unit 11; workload identity credentials, managed identities and Conditional Access for workload identities are unit 13; Graph PowerShell connection scopes, Find-MgGraphPermission, Sites.Selected cmdlets and the scripted grant inventory are in the M365 Administration Professional unit 3 article and only linked.
- Our analysis, not from a source: Tier 0 label for the three escalation permissions; the statement that `Application.ReadWrite.All` lets an app act as other apps is backed by the permission note in the Graph permissions reference [2] ("Permissions that allow managing credentials, such as Application.ReadWrite.All, allow an application to act as other entities"); the quarterly checklist; the creep pattern table; both worked examples are illustrative.
- Volatile: app governance licensing and definitions, Graph activity logs licensing, Agent ID features, Application Access Policies retirement timing. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of 6qQFkhrPtds, the titles of GVJNGGwyWlc and fJhmNpkRdYU, and 15 sources opened today (14 Microsoft Learn via GitHub source files or WebFetch, 1 Microsoft Security Blog). No pre-written source article existed for this course.
- Internal links: course page (3x), units 11 (previous), 13 (next, 2x), 14 (slugs from `artikel-slugs.txt`; written in parallel); M365 Administration Professional unit 3 (`microsoft-graph-powershell-permissions`, 3x); entities microsoft-graph-permissions, least-privilege, microsoft-graph-activity-logs, service-principal, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,999.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked: Graph permissions overview quotes, permissions reference descriptions (RoleManagement.ReadWrite.Directory, AppRoleAssignment.ReadWrite.All, Application.ReadWrite.All), least-privilege definitions, Selected scopes, Exchange RBAC for Applications (replaces Application Access Policies, union rule, Test-ServicePrincipalAuthorization caveat, no retirement date), Graph activity logs (P1, Security Administrator, MCP Server), app governance and app hygiene (Workload ID Premium), Agent ID GA April 2026 and lifecycle policies, Midnight Blizzard blog (detected January 12, 2024; legacy test OAuth app; full_access_as_app).
- Corrected: Application.ReadWrite.All credential claim now backed by Microsoft's note in the Graph permissions reference ("Permissions that allow managing credentials, such as Application.ReadWrite.All, allow an application to act as other entities") [2]; Midnight Blizzard guidance now quoted verbatim (blog says review, not remove); Exchange quote trimmed to the verified sentence; app governance inventory description narrowed to what the page states; source [11] date updated to November 16, 2026.
- Word count (`wc -w`, H1 to end of conclusion): 4,009.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer; meta title count corrected (58, not 57); description (152), FAQ (7), course page and prev/next links (units 11 and 13) checked.
- Expert addition: EWS retirement in Exchange Online (disabled by default from October 1, 2026, final shutdown planned April 1, 2027) after the Midnight Blizzard paragraph, with advice to treat remaining `full_access_as_app` grants as migration items; new source [16] (Exchange Team Blog, opened today).
- Removed the reader-facing note that one unit video was not checked (internal remark; kept in the editorial notes).
- Overlap with unit 11: replaced the FAQ "Who can grant Microsoft Graph application permissions?" (answered in unit 11) with "Is Application.ReadWrite.All a dangerous permission?".
- Word count (`wc -w`, H1 to end of conclusion): 4,066. No exam codes, no certification names, no em dashes, no YouTube links.
