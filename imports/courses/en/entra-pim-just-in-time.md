# SEO metadata

| Field | Value |
|---|---|
| Meta title | Entra PIM Just-in-Time Access: Setup, Settings, Pitfalls (56 characters) |
| Meta description | Set up just-in-time admin access with Entra PIM: eligible vs active, activation settings, approval, PIM for Groups and Azure, licensing (Dec 2026). (147 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/` |
| Main keyword | Entra PIM just-in-time access |
| Search intent | Practical how-to: "How do I replace permanent admin rights with just-in-time access in Microsoft Entra PIM, and which settings should I use?" Audience: Entra and Azure admins, security architects, IT leads who own admin roles |
| Secondary keywords | Privileged Identity Management, eligible vs active assignment, PIM role activation, PIM role settings, PIM approval workflow, PIM for Groups, PIM for Azure resources, PIM authentication context, PIM licensing, emergency access accounts |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,383 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Entra PIM just-in-time access setup guide eligible assignment". Page one is dominated by Microsoft Learn (PIM overview, deployment plan, "Activate eligible Azure role assignments", the Azure RBAC PIM integration page, the Graph PowerShell PIM tutorial), plus a training module, a university IT best-practice page and an AWS blog about just-in-time access to AWS through Entra.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com PIM overview and deployment plan | complete feature list, terminology, role-by-role planning table | long, spread across many pages, little prioritization |
| learn.microsoft.com role settings pages | exact settings and limits | no recommended values, MFA caveat easy to miss |
| University best-practice page | short, opinionated settings | written for one tenant, no licensing, no groups or Azure |
| Training module | basic concepts | no current preview features, no pitfalls |

**Gaps this article fills:** One page that goes from "why standing admin rights are dangerous" to concrete role settings, with recommended values, the MFA re-prompt caveat, PIM for Groups and Azure resources, the new PIM-only mode for Azure, licensing and lockout risks, as of December 2026. Access reviews, entitlement management and lifecycle workflows are covered in the next unit on identity governance and only touched here.

---

# Entra PIM Just-in-Time Access: Set Up Eligible Admin Roles the Right Way

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft Entra Privileged Identity Management (PIM) gives admins just-in-time access: instead of holding a role all the time, a user is *eligible* and *activates* it when needed, for a limited time, with MFA, a justification and, if you want, approval [1]. When the time runs out, PIM removes the active assignment within seconds [4]. PIM covers Microsoft Entra roles, Azure resource roles and group membership or ownership. It needs Microsoft Entra ID P2 or Microsoft Entra ID Governance licenses, as of December 2026 [1][2].

> **Key takeaways**
> - Eligible and active assignments give exactly the same permissions. The only difference is that an eligible user must activate first [1].
> - Activation maximum duration can be set from 1 to 24 hours per role [3]. Keep it short: one to two hours for most admin roles.
> - "Require MFA on activation" does not always prompt again. If you need a fresh, strong sign-in for every activation, use a Conditional Access authentication context with sign-in frequency set to every time [3].
> - Approval without named approvers plus no active Global Administrators can lock you out of your tenant. Keep two or more emergency access accounts as permanent active Global Administrators [3][11].
> - PIM for Groups extends just-in-time access to anything a group grants. A group brought into PIM cannot be taken out again, and dynamic and synced groups are not supported [6].
> - For Azure, the new PIM-only mode (preview) can block active role assignments made outside PIM [12].

> **About this unit:** This is unit 16 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how [Defender for Identity detects attacks on Active Directory](https://www.m365.fm/learn/course/identity-access-professional/defender-for-identity/). This unit removes what those attackers want most: standing admin rights in Entra ID and Azure.

## Why standing admin rights are the real problem

The video in this unit, "Microsoft Entra PIM: Set Up Just-In-Time Admin Access", starts with a simple calculation. A typical admin holds their rights 168 hours a week but uses them for maybe 30 minutes. The numbers are an illustration, not a measurement, but the point holds. For the rest of the week the privilege sits there, waiting for a phishing mail, a reused password or a stolen laptop.

An attacker who gets a permanent Global Administrator does not need to escalate anything. With PIM, the same stolen account is a normal user until someone activates a role, and activation asks for MFA, a reason and maybe a second person.

Microsoft names two risks PIM reduces: a malicious actor getting access, and an authorized user accidentally affecting a sensitive resource [1]. The second one matters more than people admit. An admin who is not elevated while reading mail cannot delete a production subscription by mistake.

PIM does not create new roles. The video is right about that: it changes *how* roles are assigned, not what they can do [1]. It does not replace least privilege either. If everyone is eligible for Global Administrator, you have only added a click. Choose the smallest role first, then make it eligible.

## Core terms: eligible, active, permanent, time-bound

Microsoft's terminology is precise, and it helps to get it right [1]:

| Term | Meaning |
|---|---|
| Eligible | The user must activate the role before using it (MFA, justification, approval) |
| Active | The user has the role's permissions without doing anything |
| Activated | An eligible user activated the role and is now active for a set period |
| Permanent eligible | Always allowed to activate, no end date |
| Time-bound eligible | Allowed to activate only between a start and end date |
| Permanent active | Always has the role. The classic "standing access" |
| Time-bound active | Has the role between a start and end date, for example a contractor for two weeks |

Microsoft states: "There's no difference in the access given to someone with a permanent versus an eligible role assignment" [1]. The protection comes from the activation step and the time limit.

The video recommends time-bound eligibility, for example one year, so that someone has to confirm the need again. We agree. Role settings let you force this with **Expire eligible assignment after**, and you can forbid permanent active assignments with **Allow permanent active assignment** turned off [3]. When an assignment nears its end, users can request an **extend**; after it expired, they can request a **renew** [1]. Both need approval from a Global Administrator or Privileged Role Administrator [10].

## What PIM can manage

PIM has three providers, plus newer preview areas, as of December 2026 [1]:

| PIM provider | What becomes just-in-time | Who can be assigned |
|---|---|---|
| Microsoft Entra roles | Global Administrator, Exchange Administrator, Security Administrator and all other directory roles | Users, groups |
| Azure roles | Owner, Contributor, User Access Administrator and other Azure RBAC roles at management group, subscription, resource group or resource scope | Users, groups; agents and agent identities in preview |
| Groups | Membership or ownership of a security group or Microsoft 365 group | Users, groups; agents and agent identities in preview |
| App roles (preview) | Application roles | Users, groups, agents, agent identities |

Microsoft marks agent support and app roles as preview requiring a Microsoft 365 E7 license; for Azure agent assignments it says "licensing requirements have not yet been announced" [1][13]. Treat these as previews to watch, not as production features.

Other preview capabilities listed on the PIM overview page include activating roles in the My Access portal, connecting to virtual machines after activation, Azure Bastion session analytics and recordings, activating a lower-privileged Azure role than the one you are eligible for, and converting active Azure role assignments to eligible [1].

## Licensing as of December 2026

You need "either Microsoft Entra ID Governance licenses or Microsoft Entra ID P2 licenses to use PIM and all of its settings" [2]. The video says any organization with Microsoft Entra can use PIM. Every tenant can see it, but using it requires one of these licenses. Microsoft Entra Suite and Microsoft 365 E7 also include the ID Governance capabilities [2]. P2 itself comes with Microsoft 365 E5 and E7; Microsoft 365 E3 and Business Premium include only P1 [2]. Many E5 tenants already own PIM and never switched it on.

Microsoft says to have P2 or Governance licenses for these users [2]:

- users with eligible or time-bound assignments to Entra or Azure roles managed with PIM;
- users with eligible or time-bound membership or ownership in PIM for Groups;
- users who approve or reject activation requests;
- users assigned to an access review, and users who perform access reviews.

Two licensing facts to plan around:

- **P2 is frozen for new governance features.** Microsoft states that "no new Identity Governance & Administration (IGA) features or capabilities will be added to the Microsoft Entra ID P2 SKU" [2]. New features land in Entra ID Governance.
- **Expiry hurts.** If the P2, Governance or trial license expires, eligible role assignments to Entra roles are removed, active time-bound assignments become permanent active, PIM settings are removed and PIM stops sending emails [2]. Permanent active assignments stay. In other words, a lapsed license can turn your carefully time-limited setup into permanent standing access.

## Set up Entra roles in PIM: the admin path

All steps run in the Microsoft Entra admin center at entra.microsoft.com.

### 1. Assign a role as eligible

Sign in as at least a Privileged Role Administrator [9]. Then:

1. Browse to **ID Governance** > **Privileged Identity Management** > **Microsoft Entra roles**.
2. Select **Roles**, then **Add assignments**.
3. Select a role and a member, then **Next**.
4. Under **Assignment type**, select **Eligible**.
5. Set start and end dates, or permanent if your settings allow it. Select **Assign** [9].

To move existing standing admins, open **Assignments** > **Active assignments**, select the assignments, choose **Manage Assignments** and change the type to **Eligible**. This bulk conversion is in preview as of December 2026 [9].

One safety net to know: an active time-bound Global Administrator assignment is not removed at expiry if it is the last active Global Administrator assignment in the tenant [9]. PIM also prevents removal of the last active Global Administrator and Privileged Role Administrator assignments [1].

### 2. Configure role settings

Role settings live under **ID Governance** > **Privileged Identity Management** > **Microsoft Entra roles** > **Roles**, then select a role and its settings [3]. Each role has its own settings. These are the ones that matter, with our recommended starting values for highly privileged roles:

| Setting | What it does | Our starting value (Global Admin, Privileged Role Admin, Security Admin) |
|---|---|---|
| Activation maximum duration | 1 to 24 hours [3] | 1 to 2 hours |
| On activation, require MFA | Asks for MFA unless the session already has strong auth [3] | Minimum for every role |
| On activation, require Conditional Access authentication context | Applies a Conditional Access policy at activation [3] | Preferred for top roles, with phishing-resistant authentication strength and sign-in frequency every time |
| Require justification on activation | Free text reason [3] | On |
| Require ticket information on activation | Ticket number field; not checked against any ticketing system [3] | On if you have a ticket process |
| Require approval to activate | Named approvers must approve [3] | On for Global Admin and Privileged Role Admin, with at least two approvers |
| Expire eligible assignment after | Forces end dates on eligibility [3] | 6 or 12 months |
| Allow permanent active assignment | Allows standing access [3] | Off (break-glass accounts are the exception) |
| Notifications | Emails on assignment and activation [3] | Send activation alerts to the security team |

The video's longer list of pitfalls matches this table: activation windows that are too long ("a 24-hour activation is basically permanent access"), no MFA at activation, and eligibility without approval for the most sensitive roles.

### The MFA caveat most guides miss

The video says that with MFA required, PIM asks again even though the user is already signed in. That is not guaranteed. Microsoft's settings page says: "Users might not be prompted for multifactor authentication if they authenticated with strong credentials or provided multifactor authentication earlier in the session" [3].

If you want proof at activation time, use the authentication context setting [3]:

1. Create a [Conditional Access authentication context](https://www.m365.fm/entity/conditional-access-authentication-context/) and a Conditional Access policy for it. Scope the policy to all users or to eligible users, not to the directory role, because during activation the user does not have the role yet.
2. Require an authentication strength, for example phishing-resistant MFA, and optionally a compliant device.
3. Set sign-in frequency to **Every time** under session controls. Microsoft says this "ensures users must reauthenticate each time they activate a privileged role" [3].
4. Select the context in the PIM role setting **On activation, require Microsoft Entra Conditional Access authentication context**.

Details worth knowing [3]:

- In the role settings you choose MFA or an authentication context for activation, not both. Create and enable the Conditional Access policy *before* you reference the context in PIM. If no policy targets the context, PIM falls back to requiring MFA [3].
- After one reauthentication, a 10-minute window applies across Entra roles, Azure roles and groups.
- The authentication context only protects the activation. To also control where the role is *used*, add a second Conditional Access policy targeting the directory roles.
- Anyone who can edit Conditional Access policies can now change who may activate. Treat Conditional Access Administrators and Security Administrators as highly privileged.

The [Conditional Access unit](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/) covers authentication contexts and strengths in depth, and [unit 6 on passkeys](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/) covers the phishing-resistant methods you want admins to use.

### 3. Approval without locking yourself out

"Require approval to activate" needs at least one approver, and Microsoft recommends at least two. Approvers do not need any admin role. If you select no approvers, active Privileged Role Administrators and Global Administrators become the default approvers [3].

Microsoft warns that you will be locked out of the tenant if all three conditions are true [3]:

- all Privileged Role Administrators and Global Administrators are eligible, none active;
- approval is required for activation;
- no approvers are configured.

The fix is the same as in the video's last pitfall: emergency access accounts. Microsoft recommends two or more cloud-only accounts on the `*.onmicrosoft.com` domain, protected with phishing-resistant methods such as passkeys (FIDO2) that differ from your normal admin methods, excluded from Conditional Access policies that block or restrict sign-in, and, in PIM, with the Global Administrator role as "permanent active (not eligible)" [11]. The video says one or two; Microsoft's current guidance says two or more.

## The activation workflow from the user's side

The video follows a helpdesk admin, Sarah, through one activation. Here is the same flow with the current paths [4]:

1. Sarah opens **ID Governance** > **Privileged Identity Management** > **My roles** in the Entra admin center. A preview alternative is **Roles** in the My Access portal at myaccess.microsoft.com [4].
2. She selects the eligible role and **Activate**.
3. She sets a duration within the maximum, for example one hour.
4. She enters a justification and a ticket number, such as "Fix sync error, ticket 98".
5. She completes the MFA or authentication context prompt.
6. If approval is required, the request goes to the approvers. She can track it under **My requests** [4].
7. After approval, PIM creates the active assignment within seconds [4].
8. When the time ends, or when she deactivates early, PIM removes the assignment within seconds [4].

One practical caveat from Microsoft: some applications cache role information. After activation, a user may not see the new access right away; after deactivation, a cached session may still work for a while. Signing out and in again often helps [4]. Plan short activations with this in mind, and do not rely on the end time as an exact cut-off for open sessions.

The video says the maximum duration can be set from 30 minutes to 24 hours. Microsoft's current documentation says 1 to 24 hours, both for Entra roles and Azure resource roles [3][7].

## PIM for Groups: just-in-time access to anything a group grants

PIM for Groups lets users activate membership or ownership of a security group or Microsoft 365 group. Microsoft lists what such groups can control: "Microsoft Entra roles, Azure roles, Azure SQL, Azure Key Vault, Intune, other application roles, and third-party applications" [5]. Until January 2023 the feature was called "Privileged Access Groups" [5]. Each group has two policies: one for membership activation and one for ownership activation [5].

To bring a group into PIM: **ID Governance** > **Privileged Identity Management** > **Groups** > **Discover groups**, select the group, then **Manage groups** [6].

Rules from Microsoft's pages, as of December 2026:

- "Dynamic groups and groups synchronized from an on-premises environment can't be managed in PIM for Groups" [6]. The video mentions only dynamic groups; synced groups are excluded too.
- "Once a group is managed, it can't be taken out of management" [6]. The video says the same. Choose groups deliberately.
- Groups in restricted management administrative units are not supported [6].
- Admins and group owners can still change membership through the normal Groups experience, which overrides PIM [6]. Lock down who owns these groups.
- A group does not have to be role-assignable to use PIM for Groups. But role-assignable groups get extra protection: only Global Administrators, Privileged Role Administrators or the group owner can manage them, and other admins cannot reset their members' credentials. Microsoft recommends role-assignable groups for groups that give access to sensitive resources. A tenant can have up to 500 role-assignable groups [5].

**When to use groups instead of direct role eligibility:** when one job needs several roles at once. For example, a "Messaging admins" group that holds Exchange Administrator and Teams Administrator. The admin activates group membership once and gets both roles. Users activate group membership under **My roles** > **Groups** [14].

## PIM for Azure resources

For Azure, PIM manages Azure RBAC roles at management group, subscription, resource group or resource scope. You start under **ID Governance** > **Privileged Identity Management** > **Azure resources** and pick the management group or subscription [7]. The model is the same: eligible Owner or Contributor, activation with MFA and justification, automatic expiry. Activation maximum duration is again 1 to 24 hours [7].

The video's example fits well: a developer who needs Contributor in production only during a deployment window. Make the developer eligible, require justification and limit activation to the window.

Two Azure features worth knowing, both in preview as of December 2026:

- **Least-privilege activation.** When the policy allows it, a user eligible for Contributor can activate Reader instead. The eligible role's policy (approval, authentication, maximum duration) still applies [7].
- **PIM-only mode.** An Azure Policy assignment, "Azure role assignment management should be restricted to Microsoft Entra Privileged Identity Management", blocks *active* role assignments made through **Access control (IAM)** once you switch it from **Audit** to **Deny**. Eligible assignments still work in both places, and existing assignments keep working [12]. Start in Audit, review what would be blocked, add exemptions, then enforce. Microsoft warns to have emergency access accounts with permanent active Global Administrator first [12].

PIM-only mode closes a gap the video does not cover. Without it, an Owner can always bypass PIM by adding a permanent role assignment in the Azure portal.

## Monitoring: alerts and audit history

PIM includes security alerts for Entra roles [8]. Useful ones:

| Alert | Trigger |
|---|---|
| Administrators aren't using their privileged roles | No activation for a set number of days (0 to 100) |
| Roles don't require multifactor authentication for activation | A role can be activated without MFA |
| Potential stale accounts in a privileged role | Accounts in privileged roles that haven't signed in for a while |
| Roles are being assigned outside of Privileged Identity Management | Someone assigned a privileged role directly; Microsoft says this "might indicate an active attack" |
| There are too many Global Administrators | Number and share of Global Administrators above your thresholds |
| Roles are being activated too frequently | Same role activated repeatedly in a set period |

Several alerts offer an in-portal fix, for example removing the account from the role or making MFA required [8].

Audit history for role assignments and activations covers the past 30 days in PIM [10]. The PIM resource audit page says the same and recommends Azure Monitor diagnostic settings to keep data longer, sent to a storage account or Log Analytics [15]. If auditors ask who held Global Administrator last March, 30 days will not be enough. Route the logs from day one.

PIM also supports access reviews of privileged roles [1]. The video mentions reviews that remove stale assignments. How to build reviews, decisions and auto-apply is part of the [next unit on identity governance](https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/).

## Worked example: a 30-day PIM rollout for a 1,500-user tenant

**Situation (illustrative):** 11 permanent Global Administrators, 25 other permanent Entra role holders, 4 Azure subscriptions with 18 permanent Owners. The tenant already licenses Entra ID P2 for its admins.

**Week 1: prepare**

1. Create two emergency access accounts with passkeys on security keys, permanent active Global Administrator, excluded from blocking Conditional Access policies [11]. Set up sign-in alerts for them.
2. Check licenses: every eligible user and every approver needs P2 or Governance [2].
3. Map each admin to the smallest role that covers their job. Microsoft's deployment plan starts with Global Administrator and Security Administrator, "because they're the users who can do the most harm when compromised" [10].

**Week 2: pilot**

4. Configure role settings for Global Administrator, Privileged Role Administrator and Security Administrator as in the table above: one-hour maximum, authentication context with phishing-resistant strength and sign-in frequency every time, justification, approval with two named approvers [3].
5. Pilot with three admins. Microsoft recommends starting with a small pilot group [10]. Test activation, approval, deactivation and the lockout scenario.

**Week 3: convert**

6. Convert the remaining Global Administrators to eligible, then reduce them. Most can move to narrower roles. Target: two emergency accounts plus a few eligible Global Administrators.
7. Make the other 25 role holders eligible for their narrower roles, with two-hour activation and justification but no approval for lower-impact roles.
8. Turn on the alerts for roles assigned outside PIM and for too many Global Administrators [8].

**Week 4: Azure**

9. Make subscription Owners eligible, one subscription at a time, as Microsoft suggests for Azure [10]. Keep one permanent Owner per subscription only if a documented automation needs it; prefer a managed identity with a narrower role.
10. Assign PIM-only mode in Audit on the first subscription and review the results before switching to Deny [12].
11. Route Entra audit logs to Log Analytics for long-term retention [15].

**Result after 30 days:** zero standing Global Administrators except the emergency accounts, every privileged activation logged with a reason, and Azure Owners no longer permanent.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Making everyone eligible for Global Administrator | Only adds a click; attack surface stays large | Least privilege first, then eligibility |
| Leaving "a few" permanent active admins | Attackers target exactly those | Only emergency accounts stay permanent active [11] |
| 8 to 24 hour activation windows | Nearly standing access | 1 to 2 hours for high-impact roles [3] |
| Trusting "require MFA" to always re-prompt | Session MFA may satisfy it silently [3] | Authentication context with sign-in frequency every time [3] |
| Approval required, no approvers, no active admins | Tenant lockout [3] | Named approvers plus emergency accounts [3][11] |
| Onboarding random groups into PIM | Cannot be undone [6] | Pick groups that grant sensitive access |
| Ignoring Azure IAM bypass | Owners add permanent assignments outside PIM | PIM-only mode in Audit, then Deny [12] |
| License lapse | Eligible assignments removed, time-bound active become permanent [2] | Track renewal dates; alert on license changes |
| 30-day audit only | No evidence for older activations [10] | Send logs to Log Analytics [15] |

## Limits to know (as of December 2026)

- Licensing: Microsoft Entra ID P2 or Microsoft Entra ID Governance for every eligible user, approver and reviewer [2].
- Activation maximum duration: 1 to 24 hours [3][7].
- PIM for Groups: no dynamic groups, no groups synced from on-premises, no restricted management administrative units; no way to take a group out of PIM [6].
- Role-assignable groups: up to 500 per tenant [5].
- Activation in My Access, bulk active-to-eligible conversion for Entra roles, least-privilege Azure activation, PIM-only mode for Azure, and agent and app-role support are in preview [1][4][7][9][12].
- PIM audit history in the portal: 30 days [10][15].

## FAQ

### What is just-in-time access in Microsoft Entra PIM?

A model in which users get temporary permissions for privileged tasks only when they need them. Microsoft describes it as a model that "prevents malicious or unauthorized users from gaining access after the permissions expire" [1]. In PIM, the user is eligible and activates the role for a limited time.

### What is the difference between eligible and active in PIM?

An active assignment works all the time without any action. An eligible assignment must be activated first, usually with MFA, justification and sometimes approval. The permissions are identical once active [1].

### What license do I need for Entra PIM?

Microsoft Entra ID P2 or Microsoft Entra ID Governance, as of December 2026. Users with eligible or time-bound assignments, approvers and access reviewers all need a license [2].

### How long can a PIM role activation last?

From 1 to 24 hours, set per role with the activation maximum duration setting [3]. Users can deactivate early. For high-impact roles, one or two hours is enough.

### Why does PIM not ask me for MFA when I activate a role?

Because you already completed strong authentication earlier in the session [3]. If you want a prompt every time, use a Conditional Access authentication context with sign-in frequency set to every time [3].

### Should break-glass accounts be eligible in PIM?

No. Microsoft recommends assigning Global Administrator to emergency access accounts as permanent active, not eligible [11].

### Can I remove a group from PIM for Groups?

No. Once a group is managed by PIM, it cannot be taken out of management [6].

## Conclusion and next steps

PIM turns admin rights from a permanent possession into a short, logged event. The value comes from the settings: short activation windows, authentication context for a real re-prompt, justification, approval for the top roles, and no permanent active assignments except emergency accounts. PIM for Groups and Azure resources carry the same model to applications and infrastructure, and PIM-only mode closes the Azure IAM back door.

Start this week:

1. Create or check two emergency access accounts [11].
2. Count your permanent active Global Administrators.
3. Make one of them eligible and test the full activation flow. The video calls this the best first step, and we agree.
4. Configure authentication context for the top three roles.
5. Route Entra audit logs to Log Analytics.

PIM controls who can be an admin and when. Reviewing whether people still need their access, at scale, is identity governance. Continue with [unit 17 on Entra ID Governance](https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/). For related background, see [unit 2 on tenant governance](https://www.m365.fm/learn/course/identity-access-professional/microsoft-entra-tenant-governance/), listen to the episode [Privileged Identity Management (PIM) simply explained](https://www.m365.fm/show/episodes/privileged-identity-management-pim-simply-explained/), or read the glossary entries [Privileged Identity Management](https://www.m365.fm/entity/privileged-identity-management/), [Microsoft Entra ID P2](https://www.m365.fm/entity/microsoft-entra-id-p2/), [Azure RBAC](https://www.m365.fm/entity/azure-rbac/) and [phishing-resistant MFA](https://www.m365.fm/entity/phishing-resistant-mfa/). All units are on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Entra, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their source files in the public MicrosoftDocs/entra-docs repository (main branch), because learn.microsoft.com blocks scripted access; dates are the `ms.date` values in those files.

1. What is Microsoft Entra Privileged Identity Management? (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure (S)
2. Microsoft Entra ID Governance licensing fundamentals, including PIM license requirements (ms.date July 29, 2026; PIM include May 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/licensing-fundamentals (S)
3. Configure Microsoft Entra role settings in Privileged Identity Management (ms.date April 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-change-default-settings (S)
4. Activate a Microsoft Entra role in PIM (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-activate-role (S)
5. Privileged Identity Management (PIM) for Groups (ms.date April 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/concept-pim-for-groups (S)
6. Bring groups into Privileged Identity Management (ms.date April 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/groups-discover-groups (S)
7. Configure Azure resource role settings in Privileged Identity Management (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-resource-roles-configure-role-settings (S)
8. Configure security alerts for Microsoft Entra roles in Privileged Identity Management (ms.date April 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-configure-security-alerts (S)
9. Assign Microsoft Entra roles in Privileged Identity Management (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-add-role-to-user (S)
10. Plan a Privileged Identity Management deployment (ms.date April 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-deployment-plan (S)
11. Manage emergency access admin accounts (ms.date June 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access (S)
12. Configure PIM-only mode for Azure (preview) (ms.date November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-enable-pim-only-mode (S)
13. Assign Azure resource roles in Privileged Identity Management (ms.date November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-resource-roles-assign-roles (S)
14. Activate your group membership or ownership in Privileged Identity Management (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/groups-activate-roles (S)
15. View audit history for Azure resource roles in Privileged Identity Management (ms.date August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-use-audit-log (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Activate eligible Azure role assignments" and Azure RBAC PIM integration page, Microsoft Learn training module "Configure Privileged Identity Management", Microsoft Graph PowerShell PIM tutorial, Texas A&M IT "Microsoft Entra PIM Best Practices", AWS Security Blog on just-in-time access to AWS with Microsoft Entra.

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 16 "Privileged Identity Management". Video: vJbVMYJI7T4 "Microsoft Entra PIM: Set Up Just-In-Time Admin Access" (English summary and German transcript read).
- Outdated or imprecise statements in the video, flagged in the text: (a) maximum activation "30 minutes to 24 hours": docs say 1 to 24 hours [3][7]; (b) MFA always re-prompted at activation: not guaranteed [3]; (c) "any organization with Entra can use PIM": needs P2 or Governance [2]; (d) "one or two" emergency accounts: Microsoft says two or more [11]; (e) only dynamic groups excluded from PIM for Groups: synced groups too [6]. Confirmed: groups cannot be taken out of PIM [6]. Not checked and not repeated: claim that PIM use raises the Identity Secure Score. The "168 hours vs 30 minutes" figure is presented as an illustration.
- Boundaries: access reviews, entitlement management and lifecycle workflows are unit 17; Conditional Access and authentication strengths are unit 8; Defender for Identity is unit 15.
- Our recommendations, not from a source: the starting values in the role settings table, the 30-day rollout (illustrative), the common mistakes table.
- Volatile: preview features (My Access activation, bulk conversion, least-privilege activation, PIM-only mode, agents with E7), licensing. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of vJbVMYJI7T4 and 15 sources opened today (Microsoft Learn source files from the MicrosoftDocs/entra-docs repository via raw.githubusercontent.com). No pre-written source article existed for this course.
- Internal links: course page (3x), units 2, 6, 8, 15 (previous), 17 (next, 2x) (slugs from `artikel-slugs.txt`); entities conditional-access-authentication-context, privileged-identity-management, microsoft-entra-id-p2, azure-rbac, phishing-resistant-mfa, mirko-peters (`data/entities.json`); episode privileged-identity-management-pim-simply-explained (`data/sidebar_related.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,307.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Verified against MicrosoftDocs/entra-docs source files: activation maximum duration 1 to 24 hours for Entra and Azure roles [3][7]; MFA re-prompt caveat and lockout conditions [3]; licensing "either Microsoft Entra ID Governance licenses or Microsoft Entra ID P2 licenses", license expiry effects and P2 IGA freeze [2]; agent and app-role previews with E7 [1]; PIM for Groups exclusions and no removal [6]; PIM-only mode preview, Audit/Deny [12]; emergency access "two or more", permanent active [11]; activation "within seconds" [4].
- Added: Entra ID Governance capabilities are also included in Microsoft Entra Suite and Microsoft 365 E7 [2], for consistency with the ID Protection unit.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,321.

### Round B: critic/SEO/expert 2026-12-08

- Expert fix: role settings table presented "require MFA" and "require authentication context" as two settings to switch on together. In the admin center you pick one for activation; table values and a bullet changed, plus Microsoft's fallback (no Conditional Access policy for the context means MFA is required) [3].
- Added which plans include P2 (Microsoft 365 E5 and E7; E3 and Business Premium only P1) [2], consistent with unit 14.
- Checked: short answer answers the how-to intent before the first H2; FAQ 7 questions; course page linked 2x; prev (unit 15) and next (unit 17) links correct; no overlap with unit 17 beyond a pointer to access reviews.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,383.
