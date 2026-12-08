# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Entra Tenant Governance: Roles, Defaults, Tenants (59 characters) |
| Meta description | Admin roles, default settings and Microsoft Entra Tenant Governance explained: find shadow tenants, set governance relationships and monitor drift. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/microsoft-entra-tenant-governance/` |
| Main keyword | Microsoft Entra tenant governance |
| Search intent | Informational and how-to: "What does tenant governance mean in Microsoft Entra, which settings should every tenant have, and how do I find and govern the other tenants my company owns?" Audience: Entra and Microsoft 365 admins who inherit a tenant or several |
| Secondary keywords | Entra Tenant Governance related tenants, governance relationships, shadow IT tenants, configuration drift Entra, emergency access accounts, Global Administrator best practices, administrative units, guest invitation settings, cross-tenant access settings defaults, restrict tenant creation |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,526 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Entra tenant governance related tenants governance relationships". Page one is Microsoft Learn (Tenant Governance documentation hub, related tenants, deployment guide, enable tenant discovery, FAQ), two Tech Community posts (the launch post and "Should you use the new Microsoft Entra Tenant Governance or ..."), and vendor explainers such as AdminDroid.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn Tenant Governance docs (November 2026) | authoritative feature descriptions, portal steps, licensing tables | spread over 20+ pages, no link to the basic in-tenant settings, no order of work |
| Tech Community launch and comparison posts | context and positioning against older multi-tenant tools | announcement level, partly outdated after GA and new previews |
| Vendor explainers (AdminDroid) | readable summary | thin on licensing and limits, no worked example |

**Gaps this article fills:** Searchers who type "tenant governance" mean two things: the basic governance of one tenant (roles, defaults, guests) and the new Microsoft Entra Tenant Governance feature for many tenants. No page covers both. This article starts with the baseline every tenant needs, then shows how to discover, connect and monitor the other tenants, with licensing as of December 2026, a worked example and the mistakes that the video and Microsoft both warn about. Conditional Access, PIM, ID Governance and External ID have their own units and are only linked.

---

# Microsoft Entra Tenant Governance: Roles, Defaults and Control Over Every Tenant You Own

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Microsoft Entra tenant governance means two things. Inside one tenant, it is the baseline of admin roles, emergency accounts and default settings that decide who can change what. Across many tenants, it is Microsoft Entra Tenant Governance, a feature set that discovers related tenants, sets up approved cross-tenant admin access, and monitors configuration drift [1]. Microsoft built it because most large organizations run several tenants, including "shadow IT" tenants that central IT "doesn't administer and often doesn't know about" [1].

> **Key takeaways**
> - Keep Global Administrators to fewer than five and privileged role assignments to fewer than ten, as Microsoft recommends [9].
> - Create two or more cloud-only emergency access accounts with phishing-resistant sign-in and test them at least every 90 days [10].
> - Several defaults are open on purpose: any member can invite guests, register apps and, unless you restrict it, create new tenants [12][13].
> - Microsoft Entra Tenant Governance has five capabilities: related tenants, governance relationships, configuration management, resource policy (preview) and secure tenant creation [1].
> - Related tenant discovery uses three signals: B2B activity, multitenant apps and shared billing accounts. Turning it on cannot be undone [2][4].
> - Licensing differs by feature: discovery needs Microsoft Entra ID Governance, while configuration monitoring starts at Microsoft Entra ID P1, as of December 2026 [7].

> **About this unit:** This is unit 2 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [why identity is the new perimeter](https://www.m365.fm/learn/course/identity-access-professional/identity-is-the-new-perimeter/). This unit sets the governance baseline for your tenant and your tenant estate. The next unit covers [Entra Cloud Sync and Domain Services](https://www.m365.fm/learn/course/identity-access-professional/entra-cloud-sync-domain-services/).

## What a tenant is, and why governance starts there

The video for this unit, "Microsoft Entra Tenant Governance Explained for Beginners", starts with a useful definition. A tenant is an instance of Microsoft Entra ID, the directory with an organization's users, groups, devices and app registrations. It proves who someone is and decides what they may reach.

The video's best image is the private island: your users and data live on yours, and other tenants are invisible by default.

The problem is that companies rarely own one island. Microsoft's own overview lists the reasons: "mergers and acquisitions, requirements for partitioning security or privacy-sensitive workloads, test environments, and other reasons" [1]. On top of that come "shadow IT" tenants. As the video puts it, a manager with a company card can have a working tenant by the afternoon, and central IT may never hear about it.

That gives tenant governance two layers:

| Layer | Question | Tools |
|---|---|---|
| Inside one tenant | Who can change what, and which defaults are too open? | Roles, emergency accounts, security defaults, user and guest settings, administrative units |
| Across tenants | Which tenants do we own, who manages them, and are they configured as expected? | Microsoft Entra Tenant Governance, cross-tenant access settings, tenant restrictions |

## The baseline every tenant needs: roles and emergency access

Unit 1 explained why admin identities are part of the control plane. Here is the concrete baseline, based on Microsoft's role best practices.

### Least privilege for admin roles

Microsoft frames least privilege as three questions for every role assignment: "a specific set of permissions, over a specific scope, for a specific period of time" [9]. The rest of its guidance follows from that [9]:

| Practice | Microsoft's guidance | Where to check |
|---|---|---|
| Limit Global Administrators | Assign the role to "fewer than five" people. An alert card appears on the Entra overview page at five or more | Entra ID > Roles and administrators |
| Limit privileged role assignments | Keep them to "fewer than 10"; a warning appears above that | Same page, filter on privileged roles |
| Use just-in-time access | Microsoft recommends PIM so roles are eligible, not permanent | Covered in unit 16 |
| MFA for all admins | All admin accounts protected with MFA | Authentication methods, Conditional Access |
| Recurring access reviews | Review role assignments to remove what is no longer needed | ID Governance, unit 17 |
| Use groups for role assignment | Assign roles to role-assignable groups and manage them in PIM | Groups > role-assignable groups |
| Cloud-native admin accounts | "Avoid using on-premises synced accounts for Microsoft Entra role assignments" | User properties: on-premises sync |

One fact many beginners miss: when someone signs up for a Microsoft cloud service, a new tenant is created and that person becomes Global Administrator automatically [9]. That is how shadow tenants get a single, often personal, admin. Remember it when we get to tenant discovery.

### Emergency access accounts

Emergency access (break-glass) accounts protect you from locking yourself out, for example when a Conditional Access policy is wrong or the MFA service you rely on is down. Microsoft's guardrails, updated June 2026 [10]:

- Keep **at least two** emergency access accounts.
- Make them **cloud-only** accounts on the `*.onmicrosoft.com` domain, not federated or synced.
- Assign them the Global Administrator role.
- Use **phishing-resistant methods**, with passkeys (FIDO2) recommended, and use different methods than your normal admin accounts.
- **Exclude** them from Conditional Access policies that block or restrict sign-in, ideally through a dedicated group such as "EmergencyAccess". Report-only policies do not need the exclusion.
- **Alert on every sign-in** and audit event of these accounts.
- **Validate** them at least every 90 days, including the list of people allowed to use them.

Note that emergency accounts count toward the Global Administrator total, so three named admins plus two emergency accounts trigger the alert card. That is fine if documented; the goal is fewer daily-use admins.

### Security defaults or Conditional Access

Every tenant needs one minimum authentication policy, not two. Free tenants use **security defaults**; tenants with Microsoft Entra ID P1 or P2 usually replace them with **Conditional Access**, and must then disable security defaults [11]. Check which one is active at Entra ID > Overview > Properties > Manage security defaults. Tenants created on or after October 22, 2019 might already have security defaults on [11]. What they enforce and how MFA methods compare is covered in the unit on [why MFA matters](https://www.m365.fm/learn/course/identity-access-professional/why-mfa-matters/); building your own policies is covered in the unit on [Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/).

## Default settings worth changing

Entra ID is designed for collaboration first, so several defaults are more open than admins expect. The video singles out guest invitations. Review these settings in any new or inherited tenant (as of December 2026):

| Setting | Default | What it means | Where |
|---|---|---|---|
| Member users read directory | Allowed | Members "can also read all directory information (with a few exceptions)" [12] | Entra ID > User settings (most of it via Graph only) |
| Register applications | Allowed for members | Any user can create app registrations [12] | Entra ID > User settings |
| Restrict non-admin users from creating tenants | Not restricted unless set to Yes | Users can create new tenants; "The newly created tenant doesn't inherit any settings or configurations" [12] | Entra ID > User settings |
| Who can invite guests | "All users in your organization, including B2B collaboration guest users" [13] | Even guests can invite guests | External Identities > External collaboration settings |
| Guest user access level | "Limited access to properties and memberships of directory objects" [13] | Guests cannot enumerate users but can see non-hidden group memberships | External Identities > External collaboration settings |
| B2B collaboration with other Entra tenants | Enabled for all organizations [14] | Your users can invite and be invited | External Identities > Cross-tenant access settings |
| B2B direct connect | Blocked [14] | No shared channel trust until you add it | Same |
| Trust MFA and device claims from other tenants | Not trusted [14] | External users do MFA again in your tenant | Same |
| Restrict access to the Entra admin center | No | Microsoft says this switch "is **not a security measure**" [12] | Entra ID > User settings |

### The settings to change first

1. **Restrict tenant creation.** Set "Restrict non-admin users from creating tenants" to Yes and give the Tenant Creator role to the few people who need it [12]. Tenant creation stays recorded in the audit log under the activity "Create Company" [12]. This stops new shadow tenants at the source.
2. **Limit who can invite guests.** Limit invitations to members of specific admin roles, or turn them off for guests [13]. Consider an allow or deny list of domains.
3. **Lower guest access.** For most organizations, "Guest user access is restricted to properties and memberships of their own directory objects (most restrictive)" is a reasonable target [13]. Test Teams and SharePoint sharing first.
4. **Decide on app registrations.** If developers need them, give them the Application Developer role and turn off registration for everyone else [12]. App permissions are covered in the unit on [Microsoft Graph permissions](https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/).

## Administrative units: scope admin roles to part of the tenant

Without scoping, a Helpdesk Administrator can reset passwords for every user in the tenant. An administrative unit is a container for users, groups or devices. A role assigned with the scope of that unit applies only to its members [15]. The video's example matches Microsoft's: regional support staff who can only help the people they are responsible for.

Know these rules before you build them [15]:

- **The scope trap.** "If you assign a role to a user that is not a member of an administrative unit, the scope of the role is the entire tenant." Microsoft's wording refers to assigning a role without the unit scope. The video phrases this as "forgetting the unit", and the result is the same: one missing scope turns a regional admin into a tenant-wide admin. Always check the scope column after assignment.
- **No nesting.** Administrative units cannot be nested.
- **Groups are not their members.** Adding a group brings the group into scope, not its members. A scoped User Administrator can rename the group or change membership but cannot reset passwords of its members unless those users are added directly.
- **Browsing is not blocked.** Scoped admins can still browse other users with default permissions.
- **Licensing.** Creating units is free. Each admin assigned a role over a unit needs Microsoft Entra ID P1, and dynamic membership rules require P1 for each member.

Microsoft's layered example is a good target for helpdesk delegation: a custom role scoped to an administrative unit, activated through PIM with approval, plus Conditional Access at activation [9].

## Cross-tenant access: who reaches whom

Tenant governance also covers tenants you do not own: partners, customers and vendors. Microsoft Entra handles that with cross-tenant access settings, which the video sums up in three short lines that are worth keeping:

- **Inbound**: external users reach your apps.
- **Outbound**: your users reach external apps.
- **Tenant restrictions**: your users with external accounts reach external apps, controlled on your managed devices and networks [14].

There are three collaboration models [14]:

| Model | What happens | Default |
|---|---|---|
| B2B collaboration | External users become guest objects in your directory | Enabled for all Entra organizations |
| B2B direct connect | Mutual trust for Teams shared channels; users are not added to your directory | Blocked; both tenants must enable it |
| Cross-tenant synchronization | Accounts are created and updated automatically across tenants | Off; no users synced by default |

Microsoft warns that blocking by default "could block existing business-critical access" and recommends consulting stakeholders first [14]. Trust settings and per-organization scoping need Microsoft Entra ID P1 [14].

Before you tighten anything, check the sign-in logs for cross-tenant activity. The video says logs often go back only 30 days. That is correct for P1 and P2; the free tier keeps seven days [18]. Guest lifecycle is covered in the unit on [External ID and Verified ID](https://www.m365.fm/learn/course/identity-access-professional/entra-external-id-verified-id/).

## Microsoft Entra Tenant Governance: the multi-tenant toolset

Now to the feature that gives this topic its name. Microsoft describes Tenant Governance as a way to "get visibility across all your tenants and ensure they are configured to meet your security and compliance requirements", including tenants you administer, shadow IT tenants and new tenants your users create [1]. It lives in the Microsoft Entra admin center under **Tenant governance** [1].

| Capability | Purpose (Microsoft) | Status, December 2026 |
|---|---|---|
| Related tenants | "Discover observable tenant relationships" | Generally available since August 2026 [8] |
| Governance relationships | "Establish approved cross-tenant administrative access" | Generally available since August 2026; expiration, renewal and multi-tier in preview [8] |
| Configuration management | "Compare resource configuration with a baseline and report drift" | Graph APIs generally available; cross-tenant monitors, templates and deployments in preview [6][8] |
| Resource policy | "Evaluate matching Microsoft Graph requests and help prevent noncompliant resource changes" | Preview [1] |
| Secure tenant creation | "Create add-on tenants with governance and recovery capabilities" | Generally available since August 2026 [8] |

Two new built-in roles support it: Tenant Governance Administrator ("Manage all capabilities in the Microsoft Entra Tenant Governance service", marked privileged) and Tenant Governance Reader [17].

### Related tenants: find what you did not know you had

Related tenants is the discovery layer. Microsoft looks at existing connections and shows the tenants on the other end, based on three signals [2]:

1. **B2B collaboration**: guest registrations and sign-in activity, inbound and outbound.
2. **Multitenant applications**: apps registered in one tenant that are consented to or used in another.
3. **Shared billing accounts**: tenants connected through a commerce billing account.

As the video notes, the billing signal surprises people: nobody has to invite anyone for that link to exist.

Three facts matter before you turn it on:

- **It is permanent.** "Enabling tenant discovery is permanent. After you enable it, the setting can't be reversed" [4]. The Graph flag `isRelatedTenantsEnabled` cannot be set back to false [5].
- **It takes time.** Signals aggregate over several days before data appears [4].
- **It is not an ownership list.** Microsoft states that the feature "isn't an authoritative inventory of tenants an organization owns" and that "discovery establishes context, not intent" [2]. Metrics appear as orders of magnitude, not exact values, to protect user privacy [2]. Microsoft-owned infrastructure tenants are flagged as "Microsoft managed" so you can set them aside [2].

Microsoft's deployment guide suggests sorting each related tenant into three buckets [4]:

| Bucket | Typical signs | Action |
|---|---|---|
| Known and acceptable | Clear partner, vendor or customer with expected activity | Document the relationship |
| Requires governance | Internal-looking name, moderate or growing activity, unclear owner | Investigate, then consider a governance relationship |
| Potentially risky | Unknown tenant, unexpected activity, no business reason | Consider quarantine |

"Quarantine" here means using your own tenant's controls to add friction while you find the owner. Microsoft's quarantine guide lists blocking inbound and outbound access to the suspected tenant in cross-tenant access settings and blocking sign-ins to it with tenant restrictions v2 and Global Secure Access, each needing Microsoft Entra ID P1 [16]. Microsoft calls this friction "a scream test": the owners of a legitimate tenant will contact you [16]. Tenant restrictions and Global Secure Access get their own unit on [Global Secure Access and Private Access](https://www.m365.fm/learn/course/identity-access-professional/global-secure-access-private-access/).

### Governance relationships: one place to administer many tenants

A governance relationship is a directional link: one **governing** tenant governs one **governed** tenant [3]. It enables cross-tenant delegated administration, so admins sign in with their governing-tenant accounts instead of keeping local or B2B admin accounts in every tenant [3]. The handshake has three steps, or two when the tenants share a billing account [3][4]:

1. The future governed tenant sends an **invitation** (valid for 30 days). Skipped if discovery found a shared billing account.
2. The governing tenant replies with a **governance request** that includes a governance policy template with the roles, security groups and apps it wants (valid for 14 days).
3. The governed tenant **reviews and accepts**. The relationship becomes active.

After acceptance, Microsoft updates cross-tenant access settings and creates GDAP role assignments if delegated administration is configured [4]. Admins then open a supported portal with the governed tenant appended, for example `https://entra.microsoft.com/{governed-tenant-domain-or-id}`, and sign in with their home credentials [4]. Supported portals include the Azure portal, Entra, Intune, Exchange, SharePoint, Teams and Microsoft 365 admin centers [4].

Rules worth knowing [3][4]:

- **One to many** and **many to one** are supported.
- **Multi-tier** (A governs B, B governs C) is now in preview. Access is not inherited down the chain: A needs its own approved relationship with C. **This corrects the video**, which says a tenant cannot be governing and governed at the same time. That was true at launch; the multi-tier preview was announced in November 2026 [8].
- **Template changes do not apply automatically.** Send a new request for the governed tenant to accept.
- **Expiration is optional.** A relationship lifetime from 1 to 730 days is in preview; without it, relationships do not expire [3].
- **The governed tenant must approve.** It accepts each request and any lifetime. Relationships move through Active, Termination requested and Terminated states, and termination removes access granted only through that relationship [3].

### Configuration management: catch drift

Knowing who governs a tenant does not tell you whether its settings are still right. Configuration management compares a desired state with the actual state [6]:

- A **baseline** is a JSON description of the resources and properties you expect, for example a Conditional Access policy with its `State` and `ExcludedUsers` [6].
- A **snapshot** captures the current state. You can take one from a known good tenant to start a baseline. Snapshots are deleted after seven days, so download them [6].
- A **monitor** compares baseline and reality. It runs every six hours, and the first results can take up to six hours [4].
- A **drift** lists each property that differs. Fix the resource or update the baseline; the next run marks the drift as fixed [4][6].

Coverage, as stated by Microsoft: "Over 200 types of resources are supported across six Microsoft services: Entra, Intune, Exchange Online, Teams, Purview, and Defender" [1]. Each baseline can hold up to 200 resource instances, with a daily limit of 800 across all monitors [4].

### Secure tenant creation and resource policy

**Secure tenant creation** closes the gap that caused shadow tenants. When a user creates a tenant with the **Governed Workforce** option, a governance relationship with the home tenant is created automatically, but only if a default governance policy template with the ID `default` exists [4]. The billing asset also helps recover admin access when the last admin leaves [1]. It needs an Enterprise Agreement or Pay-As-You-Go subscription [4].

**Resource policy** (preview) evaluates Microsoft Graph requests at the moment of change and can block noncompliant changes. You can assign built-in policies or write custom ones in Rego, and test in `doNotEnforce` mode first. It does not scan or fix existing resources [1].

## Licensing and limits (as of December 2026)

Tenant Governance licensing is split by feature. Microsoft's licensing table, dated October 2026 [7]:

| Feature | Free | Entra ID P1 | Entra ID P2 | Entra ID Governance |
|---|---|---|---|---|
| Single-tenant configuration monitoring and drift | No | Up to 30 monitors, 800 resources per day | Same as P1 | Base plus 10 resources per day per license |
| Configuration snapshots | No | 20,000 resources per month, 12 active jobs | Same as P1 | Base plus 35 resources per month per license |
| Related tenant discovery | No | No | No | Yes |
| Governance relationship with GDAP | No | Yes | Yes | Yes |
| Governance relationship with custom multitenant app injection | No | No | No | Yes |
| New tenant creation with governance relationship | Yes | Yes | Yes | Yes |
| Resource policy (most operations, preview) | No | No | No | Yes |

Microsoft notes that P1 is included in Microsoft 365 E3 and Business Premium, P2 in Microsoft 365 E5, and Microsoft Entra ID Governance in Microsoft Entra Suite and Microsoft 365 E7 [7]. Microsoft calls the capacity that comes with P1 "Tenant Governance Basic"; "Premium" licenses (the ID Governance column) add capacity, not cross-tenant access [6][19]. Licenses count per administrator who uses a feature, and for governance relationships only in the governing tenant [19].

Other limits covered above: discovery cannot be switched off [4], requests expire after 14 days and invitations after 30 days [4], and free-tier logs last seven days [18].

## Worked example: Fabrikam finds 14 tenants

This example is illustrative. Fabrikam has 6,000 users, Microsoft 365 E5 plus Microsoft Entra ID Governance licenses, and believes it runs two tenants: production and test.

**Week 1: clean up the home tenant.** The team finds nine Global Administrators, two of them synced. They move six to narrower roles, replace the synced ones with cloud-only accounts and create two FIDO2 emergency accounts [9][10]. They restrict tenant creation to two architects with the Tenant Creator role [12] and tighten guest invitations and guest access after a Teams test [13].

**Week 2: discover.** A Tenant Governance Administrator enables related tenants, knowing it is permanent [4]. After several days, the list shows 14 tenants. Four are flagged Microsoft managed. Five are known partners and SaaS vendors. Three share Fabrikam's billing account: the test tenant, a tenant from a 2023 acquisition, and a "fabrikam-demo" tenant created by a sales engineer. Two are unknown with B2B sign-ins from Fabrikam users [2].

**Week 3: decide.** Partners are documented. The two unknown tenants are blocked as a scream test [16]. One turns out to be a marketing agency and gets an organization-specific setting; the other stays blocked.

**Week 4: govern.** A policy template grants Security Reader, User Administrator and Conditional Access Administrator to a central security group. Requests go to the three billing-linked tenants with the two-step flow [4]. The acquisition tenant accepts; the demo tenant will be deleted.

**Week 5: monitor.** A snapshot of production Conditional Access policies becomes a baseline, monitored on the home tenant and, in preview, on the acquired tenant [6]. The first drift report shows an MFA policy excluding a "temp" group of 40 users. A default policy template makes future tenants governed from day one [4].

## Common mistakes

The video ends with a list of beginner mistakes. All of them are confirmed by Microsoft's documentation:

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Assuming the company has one tenant | Other tenants stay invisible and unchecked [1] | Run related tenant discovery |
| Ignoring shadow tenants because they are not on a list | They are the most likely to be misconfigured [1] | Classify and quarantine unknown ones [4][16] |
| A tenant only one person can administer | When that person leaves, access recovery becomes a project | Two admins plus emergency accounts; billing asset recovery [1][10] |
| Assigning a role without the administrative unit scope | The role applies to the entire tenant [15] | Check scope after every assignment |
| Leaving guest invitations open to everyone | Default allows all users, including guests, to invite [13] | Restrict to members or a role |
| Blocking cross-tenant access in a hurry | Breaks business-critical collaboration [14] | Check sign-in logs and stakeholders first |
| Enabling discovery without a plan | It cannot be turned off [4] | Decide owners and buckets before you enable |

## FAQ

### What is Microsoft Entra Tenant Governance?

It is a set of Entra capabilities for organizations with several tenants: related tenant discovery, governance relationships for cross-tenant admin access, configuration management to detect drift, resource policy (preview) and secure tenant creation [1].

### How do I find all tenants my company owns?

Enable related tenants under Tenant governance in the Entra admin center. It surfaces tenants linked through B2B activity, multitenant apps and shared billing accounts [2]. It is not an authoritative ownership list, so confirm each tenant's owner and billing records [2].

### Can I turn off related tenant discovery?

No. Microsoft states that enabling tenant discovery "is permanent" and cannot be reversed [4][5].

### What license do I need for Entra Tenant Governance?

It depends on the feature. Related tenant discovery needs Microsoft Entra ID Governance. Governance relationships with GDAP and configuration monitoring work with Microsoft Entra ID P1 or P2. Governed tenant creation is available on all tiers, as of December 2026 [7].

### How many Global Administrators should a tenant have?

Microsoft recommends fewer than five, protected with MFA, plus at least two cloud-only emergency access accounts [9][10].

### How do I stop users from creating new tenants?

Set "Restrict non-admin users from creating tenants" to Yes in Entra user settings and assign the Tenant Creator role to the people who need it [12]. For new tenants that should be governed, use the Governed Workforce creation option with a default policy template [4].

### Can a governed tenant also govern other tenants?

Yes, in preview since November 2026. Each relationship needs its own approval, and access is not inherited down the chain [3][8].

## Conclusion and next steps

Tenant governance starts at home: few cloud-only admins, tested emergency accounts, a minimum authentication policy and sensible defaults. Once that is solid, Microsoft Entra Tenant Governance gives you what was missing for years: a list of related tenants, an approved way to administer them without extra admin accounts, and drift monitoring that tells you when settings change. The goal is not to lock everything down. It is to know what you own, because you cannot govern what you cannot see.

Start this week:

1. Count Global Administrators and privileged role assignments; get below five and ten.
2. Create or test two emergency access accounts.
3. Restrict tenant creation, guest invitations and app registrations.
4. Check administrative unit scopes on every scoped role.
5. Plan, then enable related tenant discovery, and sort each tenant into a bucket.

Next, continue with [unit 3 on Entra Cloud Sync and Domain Services](https://www.m365.fm/learn/course/identity-access-professional/entra-cloud-sync-domain-services/), which covers how identities reach your tenant from Active Directory. For just-in-time admin access, see the unit on [PIM](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/); for access reviews and lifecycle, see [Entra ID Governance](https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/). For agents across tenants, see the M365 Administration Professional unit on [agent governance in multi-tenant setups](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/). Glossary entries on m365.fm: [Microsoft Entra Tenant Governance](https://www.m365.fm/entity/microsoft-entra-tenant-governance/), [Global Administrator](https://www.m365.fm/entity/global-administrator/), [administrative units](https://www.m365.fm/entity/administrative-units/), [cross-tenant access settings](https://www.m365.fm/entity/cross-tenant-access-settings/), [tenant restrictions](https://www.m365.fm/entity/tenant-restrictions/) and [security defaults](https://www.m365.fm/entity/security-defaults/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and identity.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the ms.date of the page source unless stated otherwise.

1. What is Microsoft Entra Tenant Governance? (ms.date November 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/overview (S)
2. Related tenants in Tenant Governance (ms.date July 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/related-tenants (S)
3. Governance relationships (ms.date November 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/governance-relationships (S)
4. Deploy Microsoft Entra Tenant Governance end to end (ms.date November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/deployment-guide (S)
5. Enable tenant discovery (ms.date March 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/how-to-enable-tenant-discovery (S)
6. Configuration management in Tenant Governance (ms.date November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/configuration-management (S)
7. Microsoft Entra licensing, section Microsoft Entra Tenant Governance (page ms.date October 7, 2026; tenant governance table October 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/licensing (S)
8. What's new in Microsoft Entra (ms.date December 2, 2026; August and November 2026 entries). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/whats-new (S)
9. Best practices for Microsoft Entra roles (ms.date June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices (S)
10. Manage emergency access accounts in Microsoft Entra ID (ms.date June 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access (S)
11. Security defaults in Microsoft Entra ID (ms.date July 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults (S)
12. What are the default user permissions in Microsoft Entra ID? (ms.date June 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/users-default-permissions (S)
13. Configure external collaboration settings for B2B in Microsoft Entra External ID (ms.date April 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure (S)
14. Overview: Cross-tenant access with Microsoft Entra External ID (ms.date March 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview (S)
15. Administrative units in Microsoft Entra ID (ms.date October 29, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/administrative-units (S)
16. Quarantine unsanctioned tenants (ms.date April 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/quarantine-unsanctioned-tenants (S)
17. Microsoft Entra built-in roles (permissions reference; ms.date November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference (S)
18. Microsoft Entra data retention (ms.date January 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention (S)
19. Licensing for Microsoft Entra Tenant Governance (ms.date November 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/licensing (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Tech Community "Microsoft Entra Tenant Governance: secure and manage multi-tenant ..." and "Should you use the new Microsoft Entra Tenant Governance or ...", AdminDroid blog "Microsoft Entra tenant governance", Microsoft Learn Tenant Governance FAQ.

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 2 "Tenant governance basics". Video: TrAOUp7BPGk "Microsoft Entra Tenant Governance Explained for Beginners" (14:51). German transcript read in full; no English summary available.
- Flagged in text: the video says a tenant cannot be governing and governed at once; multi-tier relationships are in preview since November 2026 [3][8]. The video's "logs often only 30 days" is right for P1/P2, free tier is 7 days [18]. The video's six-hour monitor interval and "over 200 resource types across six services" match [1][4].
- Licensing names: [7] uses P1/P2/ID Governance columns; [6], [1] and the dedicated licensing page [19] use "Tenant Governance Basic" (capacity included with P1, per the E3 example in [19]) and "Premium" (each license adds 10 resources/day, matching the ID Governance column). Mapping Premium to the ID Governance column is our reading; [19] does not name the SKU outright. Recheck in Q1 2027.
- Administrative unit scope trap: Microsoft's wording ("assign a role to a user that is not a member of an administrative unit") is ambiguous; article explains it as assigning without unit scope, consistent with the video.
- Our recommendation, not from a source: order of the five "change first" settings, the counting note on emergency accounts and the five-admin alert, the Fabrikam worked example (illustrative).
- Boundaries: Conditional Access (unit 8), Graph permissions (12), PIM (16), ID Governance (17), Global Secure Access (19), External ID (20) only linked. Why admin identities are control plane is in unit 1.
- Volatile: preview status of multi-tier, expiration, cross-tenant monitors, configuration deployments and resource policy; licensing names; M365 E7 bundle.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of TrAOUp7BPGk and 18 Microsoft Learn sources opened today (source files from raw.githubusercontent.com MicrosoftDocs/entra-docs, including the licensing include file). No pre-written source article existed.
- Internal links: course page (3x), unit 1 (previous), unit 3 (next), units 8, 12, 16, 17, 19, 20 (slugs from `artikel-slugs.txt`, written in parallel); M365 Administration Professional unit 20 (file exists in `imports/courses/en/`); entities microsoft-entra-tenant-governance, global-administrator, administrative-units, cross-tenant-access-settings, tenant-restrictions, security-defaults, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,592.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked today: Tenant Governance overview, governance relationships, configuration management, deployment guide, licensing include (dated October 27, 2026) and What's new. Confirmed: GA of related tenants, governance relationships and secure add-on tenant creation in August 2026; multi-tier, expiration/renewal (1 to 730 days) and cross-tenant drift in public preview since November 2026; invitation 30 days, request 14 days; monitor every six hours, 200 instances per baseline, 800 per day; discovery permanent.
- Licensing: added [19] (Tenant Governance licensing page, November 11, 2026). Replaced "naming may still settle" with the Basic/Premium mapping and the per-administrator, governing-tenant-only licensing rule.
- Corrected "The governed tenant keeps control" (not stated in [3]; the lifecycle table says the governing tenant requests termination) to "must approve" each request and lifetime.
- Removed one redundant sentence to stay under 4,600 words.

### Round B: critic/SEO/expert 2026-12-08

- Search intent (both meanings of tenant governance) answered before the first H2. Meta lengths rechecked (title 59, description 147). Course page linked 2x, previous and next unit links correct.
- Overlap with unit 4: the security defaults subsection repeated what unit 4 covers (enforced protections, 14-day grace removal, 99.2% figure). Cut to the governance decision (one policy, where to check it) with links to units 4 and 8.
- One filler sentence removed. Expert read of roles, emergency access, defaults table, administrative units, Tenant Governance and licensing: no further corrections.
- Word count (`wc -w`, H1 to end of conclusion): 4,526.
- No exam codes, no certification names, no em dashes, no YouTube links.
