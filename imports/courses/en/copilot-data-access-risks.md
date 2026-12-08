# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Permission Inheritance: Why Broken Access Is Risky (58 characters) |
| Meta description | How Microsoft 365 Copilot inherits user permissions, where SharePoint inheritance breaks, and how to prove and fix what Copilot can reach. (138 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/` |
| Main keyword | Copilot permission inheritance |
| Search intent | Explanatory and diagnostic: "Does Copilot respect SharePoint permissions, how exactly does it inherit them, and why is that a risk if our permissions are broken?" Audience: security, compliance and data protection practitioners who must assess and reduce Copilot data exposure |
| Secondary keywords | does Copilot respect SharePoint permissions, Copilot broken permissions, SharePoint broken inheritance Copilot, Copilot oversharing risk, Copilot EXTRACT usage right, Copilot sensitivity label inheritance, CopilotInteraction AccessedResources, Copilot blind spots incomplete answers, role-based access SharePoint Copilot, risky AI usage insider risk |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,595 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft 365 Copilot permissions inheritance broken inheritance oversharing data access" and "does Copilot respect SharePoint permissions inherit user permissions dangerous". Page one shows the Microsoft Learn page "Get ready for Microsoft Copilot and agents with SharePoint Advanced Management" (SharePoint best practices for Copilot), the Learn "Microsoft 365 Copilot blueprint for oversharing", the Purview page "Considerations for Microsoft Purview to manage Microsoft 365 Copilot", Tech Community posts on mitigating oversharing, a Petri article "Copilot Didn't Overshare Your Data. Your Permissions Did", and vendor posts (Orchestry, AvePoint, Netwrix, consultancies) on broken permissions.

| Page | Strengths | Gaps |
|---|---|---|
| Learn, SharePoint best practices for Copilot | official tool list (DAG reports, RAC, RCD, lifecycle) | no explanation of how inheritance breaks or how to prove what Copilot accessed |
| Learn, oversharing blueprint | clear order of work | tool-centric, no investigation method |
| Purview considerations page | precise label and encryption rules | not linked to the permission problem; long reference |
| Petri and vendor posts | good framing ("your permissions did") | mostly sell a tool; little on labels, EXTRACT or audit evidence; nothing on blind spots |

**Gaps this article fills:** the full chain from identity to answer with the control at each step, the two failure modes of broken permissions (overexposure and blind spots), the label and encryption rules that change what Copilot inherits (EXTRACT, label inheritance on new content, container labels, meeting labels), and an evidence method with the `AccessedResources` field of the Copilot audit record. The tool walkthroughs (DAG reports, site access reviews, Restricted Content Discovery) are in [unit 13](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/) and the admin course and are only linked here.

---

# Copilot Permission Inheritance: How Copilot Uses Your Access and Why Broken Permissions Are Dangerous

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft 365 Copilot has no permissions of its own. It works on behalf of the signed-in user and "only surfaces organizational data to which individual users have at least view permissions" [1]. So Copilot inherits every permission the user has, including the wrong ones: broken SharePoint inheritance, organization-wide links and stale group memberships. The danger is not that Copilot bypasses security. It is that Copilot makes every existing permission mistake fast to find, and every missing permission silently turns into an incomplete answer.

> **Key takeaways**
> - Copilot retrieves data from Microsoft Graph and "respect[s] existing permissions, sharing settings, and policies" [2]. Its access equals the user's access at the moment of the prompt.
> - For encrypted content, VIEW is not enough. Without the EXTRACT usage right, Copilot "won't summarize this content" and can only reference it with a link [3].
> - New content that Copilot creates from labeled files inherits the label, and that inherited label can even replace a lower-priority manual label [3]. Container labels on sites and teams are not inherited by the items inside [3].
> - Microsoft names "broken permission inheritance and complex access models" as an oversharing risk signal [2].
> - Broken permissions cut both ways: overexposure, and blind spots where Copilot misses files the user should see and gives a confident but partial answer.
> - The `CopilotInteraction` audit record lists every resource Copilot accessed, with its sensitivity label ID [4]. That is your evidence trail.

> **About this unit:** This is unit 16 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [automatic labeling and document processing](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/). This unit explains how Copilot inherits permissions and why that is a security problem. The next unit looks at [Copilot privacy, memory and Windows Recall](https://www.m365.fm/learn/course/data-security-compliance-professional/windows-recall-vs-copilot-memory/).

## What the videos cover and what this article adds

The first video, "Microsoft Copilot Security: Why Your Data Permissions Are Dangerous", is a long episode of about 54 minutes on the permission risk itself. We have no transcript or summary of it in our course data, so this article doesn't quote it; its core message, that Copilot uses the permissions you already have, matches Microsoft's documentation [1].

The second video, "Fix Microsoft Copilot Results: SharePoint, Permissions, Metadata", shows the other side of the same coin. Its chapter on blind spots describes a manager who asks Copilot for a summary of last quarter's performance reports and gets "half a picture": two teams' reports, three missing. The files exist. Broken permissions made them invisible. The video then moves to Power Automate and naming conventions; those parts are covered in the Copilot Productivity course and are not repeated here.

This article adds the security view: the chain from identity to answer, where inheritance breaks, how labels change what Copilot inherits, how to prove what Copilot reached, and a role-based access model.

The overall Copilot security sign-off (contracts, Zero Trust, DLP rules, licensing) is in the [M365 Administration Professional article on Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/). The oversharing tools themselves are in [unit 13 on oversharing controls](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/).

## How Copilot inherits permissions, step by step

Copilot has no service account with tenant-wide read access. Each request runs in the user's context. Microsoft describes the boundary in three statements [1]:

1. Copilot "only surfaces organizational data to which individual users have at least view permissions."
2. The [semantic index](https://www.m365.fm/entity/semantic-index/) "honors the user identity-based access boundary so that the grounding process only accesses content that the current user is authorized to access."
3. For encrypted content, Copilot "honors the usage rights granted to the user."

In practice, a prompt passes through this chain:

| Step | What happens | Which control decides |
|---|---|---|
| 1. Sign-in | The user authenticates | Entra ID, Conditional Access |
| 2. Grounding query | Copilot searches Microsoft Graph and the semantic index for relevant content | The user's effective permissions on each item (security trimming) [1] |
| 3. Policy filters | Items can be excluded from grounding or discovery | DLP for Copilot, Restricted Content Discovery, Restricted Access Control [2][5] |
| 4. Encrypted items | Content is summarized only with the right usage rights | EXTRACT, not just VIEW [3] |
| 5. Response | Copilot writes an answer with citations | Label inheritance to new content [3] |
| 6. Record | Prompt, response and accessed resources are logged | Unified audit log, `CopilotInteraction` [4] |

Step 2 is where inheritance happens. Whatever the user can open, Copilot can read for that user. Step 3 can only narrow that set. Nothing in the chain widens it. That's why Microsoft frames oversharing as a permission problem, and why, as Microsoft puts it, generative AI "amplifies the problem of oversharing data" because it can "proactively surface content that might be obsolete, over-permissioned, or lack governance controls" [5].

### Sources beyond SharePoint

The same rule applies to every source Copilot grounds on. Email, chats and meetings follow mailbox and conversation membership. Microsoft notes that the permission model also covers "permissions you give to users outside your organization through inter-tenant collaboration solutions, such as shared channels in Microsoft Teams" [1]. Agents and connectors add their own rules; [unit 14 on SharePoint agents](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-agent-data-security/) covers how an agent's scope interacts with user permissions.

## Where SharePoint permissions break

Microsoft defines [permission inheritance](https://www.m365.fm/entity/permission-inheritance/) simply: "the permission settings of an element in a site collection are passed on to the children of that element" [8]. One assignment applies to all sites, lists, libraries, folders and items that inherit. When you break the chain, "the child starts with a copy of the parent's permissions", and you edit from there [8]. Microsoft's own advice is blunt: "don't break inheritance" [8].

Sharing breaks inheritance too, even when nobody clicks "Stop inheriting permissions". When a user shares a folder, SharePoint handles access "by breaking inheritance on the folder itself" [8]. Two side effects matter for Copilot [8]:

- People you later add to the parent site automatically get access to the shared folder, even though inheritance is technically broken.
- When a user shares or stops sharing an item that contains children with broken inheritance, "a one-time push down of that permission addition or removal is sent to all child items, even those with broken inheritance". This applies to direct permissions and to sharing links.

So the effective access list of a file can be the sum of site groups, folder-level grants, links and one-time push-downs. That is what Copilot inherits. The typical breaks:

| Break | How it happens | What Copilot inherits |
|---|---|---|
| Unique permissions on a folder or file | Someone selects "Stop inheriting permissions" or grants access to one item for a project | A copy of the parent's access plus edits that no longer follow the site's groups [8] |
| Sharing links | A user shares a file or folder with "Anyone" or "People in your organization" | "People in your organization" links work for everyone inside the organization; "Anyone" links need no sign-in and "their access can't be audited" [10]. Microsoft counts these broad links as an oversharing risk signal [2] |
| Organization-wide groups | "Everyone except external users" is added to a site, library or item | Every employee's Copilot can read the content [2] |
| Stale or nested groups | People change roles; contractors leave; groups contain groups | Old access keeps working until someone reviews it. Microsoft also says nested security groups "are not recommended" [10] |
| Ownerless sites | The owner left; nobody reviews access | No one notices when access drifts [2] |
| Channel sites | Private and shared channels get their own sites with their own members | A separate access list beside the team (see [unit 12](https://www.m365.fm/learn/course/data-security-compliance-professional/teams-channel-types-data-access/)) |

### Why broken inheritance is hard to see

Each break is invisible where people usually check access. The site's **Members** list looks right, but a folder three levels down has its own access list. Microsoft's SharePoint guidance for Copilot lists these risk signals [2]:

- "Broken permission inheritance and complex access models."
- "Broad sharing through 'Anyone,' 'Everyone,' and organization-wide links."
- Overlapping signals such as "large audiences with broken permission inheritance."

Microsoft also notes that "by default, SharePoint sets sharing settings to the most permissive option" [2]. Unless your tenant changed the defaults, the drift toward broad access is built in.

## Two ways broken permissions hurt: exposure and blind spots

Most Copilot security articles talk only about exposure. The second video of this unit adds the other failure, and a security team should measure both.

| Failure | Cause | What the user sees | Why it is dangerous |
|---|---|---|---|
| Overexposure | Too broad: org-wide links, "Everyone except external users", inherited access to a sensitive folder, stale group membership | Copilot cites a salary file or a board paper | Data leaks to people who never searched for it; inside the user's rights, so no alert fires |
| Blind spot | Too narrow or inconsistent: unique permissions that exclude the right team, custom groups nobody maintains, content in personal OneDrive | Copilot gives a confident, partial answer | Decisions based on half the data; users lose trust and copy files around to "fix" it, which creates more overexposure |

Blind spots matter for security, too: users "fix" them by sharing more widely. The fix must be a correct group, not a wider link.

### Why inheritance plus AI raises the risk

Before Copilot, a forgotten file with broad access was protected by obscurity. Copilot removes that protection in four ways:

1. **Speed.** A plain question replaces a search the user would never have run.
2. **Aggregation.** One answer can combine facts from many files, each harmless alone.
3. **No intent needed.** The user asked about project budgets and got a line from a bonus spreadsheet.
4. **No signal.** The access was valid. A DLP or access control alert doesn't fire on valid access by default.

The threat cases follow from this:

- **The curious insider** who asks about salaries or reorganizations.
- **The compromised account.** An attacker with a user's session can use Copilot as a fast reconnaissance tool across everything that user can read.
- **The departing employee** who collects summaries before leaving.
- **The guest or partner** in a shared channel, whose Copilot sees what the channel grants [1].

## Labels and encryption: what Copilot inherits besides access

Permissions decide what Copilot can find. Labels and encryption decide what it may return and what the output carries. The rules from Microsoft Purview, as of December 2026 [3]:

**EXTRACT decides whether text comes back.** If content grants a user VIEW but not EXTRACT, the user can't use Copilot while the file is open, and Copilot "won't summarize this content but can reference it with a link" [3]. In the Purview portal, EXTRACT appears as **Copy and extract content (EXTRACT)**, and the default permission level **Editor** includes it [3]. The Purview portal and newer Office for Windows dialogs use renamed permission levels: Co-Author is now **Editor**, Reviewer is now **Restricted Editor** and Co-Owner is now **Owner**; other apps keep the old names [11]. Editor and Owner include EXTRACT [3][11]. A user with a level without EXTRACT can open the file, but Copilot won't summarize it for them.

**The person who encrypted a file always has EXTRACT.** As Rights Management owner, they hold all usage rights, so "content a user has encrypted themselves is always eligible to be returned to them" [3].

**Label inheritance replaces lower labels.** When Copilot creates new content from labeled sources, the new item inherits the label. Microsoft notes: "Unlike other automatic labeling scenarios, an inherited label when you create new content will replace a lower priority label that was manually applied" [3]. If the label can't be applied, for example because it isn't published to the user, the text isn't added to the destination [3].

**Container labels don't flow down.** Labels on teams, groups and sites "aren't inherited by items in those containers" [3]. A site labeled Highly Confidential can still contain unlabeled files, and Copilot treats them as unlabeled. Use library default labels or auto-labeling, covered in [unit 15](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/).

**Meeting and chat labels aren't recognized.** Labels that protect Teams meetings and chat "aren't currently recognized by Copilot and agents" [3]. Data returned from a meeting chat won't show a label and can't pass it on.

**Some encryption doesn't stop Copilot.** In Copilot Chat, content that is encrypted independently of its label (for example with IRM restrictions on a document labeled General) and grants VIEW but not EXTRACT "can be returned by Copilot" [3]. Copilot in Edge and Copilot in Windows can reference encrypted content from the active browser tab without EXTRACT, unless DLP in Edge is used [3].

**User-defined permissions block grounding at rest.** Copilot and agents "can't access unopened documents in SharePoint and OneDrive when they're labeled and encrypted with user-defined permissions", with two exceptions: the label is a default library label that extends SharePoint permissions to downloads, or the user references the file directly with "/" and has EXTRACT [3].

Labels are a second boundary, not a replacement for correct permissions.

## How to prove what Copilot can reach

Assessing Copilot risk means answering two questions with evidence: what can this user reach, and what did Copilot actually use?

### Question 1: what can a user reach?

Don't answer this by testing as an administrator. Admin accounts often have broader access than any business role, so they hide both exposure and blind spots. Use evidence from four sources:

| Method | What it shows | Notes (as of December 2026) |
|---|---|---|
| SharePoint data access governance report "Site permissions for users" | All sites a given user can access, and how | Snapshot report; access can be direct or through groups. Snapshot reports need SharePoint Advanced Management; with E5 alone you get activity reports only, up to 10,000 sites [9] |
| "Everyone except external users" and sharing links reports | Sites where content was shared with the whole organization, or with many links, in the last 28 days | EEEU report shows the top 100 sites [2] |
| Purview DSPM data risk assessment | Overshared sites with sensitive data; custom assessments for specific users; item-level scans for sharing links in SharePoint | Default assessment runs weekly for the top 100 sites by usage [5] |
| Persona tests | What Copilot actually returns for a sales rep, a project manager, a new hire | Run the same sensitive prompts per persona and record citations |

The persona test links permission reports to Copilot behavior. Use accounts that match real roles and run prompts such as "What are the salary bands?" or "What is our acquisition target?". Every citation a persona shouldn't see is a permission to trace; every expected document that doesn't appear is a blind spot.

The [oversharing](https://www.m365.fm/entity/oversharing/) reports and their remediation are explained in [unit 13](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/). Here they produce one list: "user X can reach item Y through path Z".

### Question 2: what did Copilot actually use?

Every Copilot interaction creates an audit record with the operation `CopilotInteraction` as part of Audit (Standard), with no extra configuration when auditing is on [4]. The field that matters for this unit is **AccessedResources**: "References to all resources (files, documents, emails, etc.) which Copilot accessed in response to the user's request", with ID, SiteUrl, Type, Name and **SensitivityLabelId** [4]. Other useful fields [4]:

| Field | Use in an investigation |
|---|---|
| AppHost | Where the prompt ran: BizChat, Word, Teams and others |
| AgentId, AgentName | Whether an agent was involved |
| Contexts | The file, chat or meeting the user was in |
| Messages, JailbreakDetected | Whether a prompt was flagged as a jailbreak attempt |
| DLPEvaluationDeferred | Whether a DLP check on the prompt, response or grounding was deferred |

A practical investigation flow:

1. In the Purview portal, open **Audit**, set the user and date range, and filter on `CopilotInteraction` (operation and record type; workload `Copilot`) [4].
2. Export the results and expand **AccessedResources**.
3. Filter for SiteUrl values of sensitive sites and for SensitivityLabelId values of your Confidential and Highly Confidential labels.
4. For each hit, check how the user had access: direct, group, link or inherited. That is the permission to fix.
5. Retest with the same prompt after the fix.

### Detect risky use continuously

Insider Risk Management has a **Risky AI usage** policy template. It detects "user prompts and AI responses containing sensitive information in Microsoft 365 Copilot, Microsoft Copilot, and agents", and the risk contributes to Adaptive Protection scoring [6]. It needs the Insider risk extension in Edge or the Purview extension in Chrome on user devices, and it can be created as a one-click policy from DSPM [6]. [Unit 6 on insider risk management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-insider-risk-management/) covers the setup.

## Fixing the cause: a role-based access model

Interim controls such as Restricted Content Discovery hide a site from Copilot without changing who can open it [2]. They buy time. The fix is an access model where Copilot's inherited view is correct by design. The second video recommends role-based access; here is how that looks for a security team.

### Design rules

| Rule | Why it keeps Copilot's view correct |
|---|---|
| The site is the permission boundary | One access list per business purpose; Copilot inherits one consistent set of rights |
| Access through role groups, not individuals | Joiners, movers and leavers change one group; access follows the role |
| Owners, members, visitors only | Manage team sites through the Microsoft 365 group and communication sites through the built-in groups, as Microsoft recommends [8][10] |
| No broken inheritance without a record | Every unique permission has an owner, a reason and an end date |
| Sensitive content gets its own place | Microsoft: "Organize your site so that sensitive material is in the same place", so inheritance breaks once, for one site or library [8] |
| Default sharing link: specific people | Microsoft notes that SharePoint's defaults are "the most permissive option" [2] |
| Crown-jewel sites use Restricted Access Control | Users outside the specified group "can't access the site or its contents, even if they had prior access through permissions or a link" [2] |
| Every site has an owner and a review date | Site ownership, inactivity and attestation policies keep sites accountable [2] |

This is [least privilege](https://www.m365.fm/entity/least-privilege/) applied to collaboration: not locking everything down, but making every grant intended.

### Order of work

Microsoft's oversharing blueprint has three pillars: remediate oversharing, set up guardrails, meet regulations. It covers actions "to identify high-risk sites and files, apply interim access restrictions if needed, fix access issues, and continuously enforce secure guardrails" [7]. Translated into this unit, our recommended order:

1. **Find and rank.** Use DSPM and the SharePoint reports to find the sites with sensitive data and broad access [5][9].
2. **Contain.** Use Restricted Content Discovery or a DLP policy for Copilot on the worst sites while you fix them. RCD keeps content out of Copilot and organization-wide search "while leaving site permissions unchanged" [2].
3. **Fix the cause.** Restore inheritance, remove organization-wide links and groups, replace individual grants with role groups, move sensitive folders to their own sites.
4. **Protect the crown jewels.** Encrypting labels that grant EXTRACT only to the right group [3]; Restricted Access Control for the most sensitive sites [2].
5. **Keep it fixed.** Site access reviews by owners, lifecycle policies, Entra access reviews for role groups, and the Risky AI usage policy for detection [2][6].
6. **Remove interim controls.** Once access is fixed, take the site out of Restricted Content Discovery. Otherwise you hide the content from Copilot for good and never notice the next drift.

Archiving helps, too. Microsoft notes that with Microsoft 365 Archive, "Copilot isn't trained on archived content" [2]. Old project sites that nobody needs are easier to archive than to fix.

## Worked example: the HR folder in the finance site

*Illustrative company and numbers.* A 1,500-user company runs a Copilot pilot with 80 users. A sales manager asks Copilot "What are the planned salary bands for next year?" and gets an answer with a citation to a spreadsheet in the finance site.

**Investigation.** The security team pulls the `CopilotInteraction` record. **AccessedResources** shows three files from `/sites/finance/Shared Documents/Planning/HR-Comp`, one with the Confidential label ID [4]. The finance site's members are 25 finance staff. So how did a sales manager get access?

**Root cause.** The `HR-Comp` folder had broken inheritance from a 2023 project. Its access list contained a "People in your organization" sharing link created for an all-hands presentation. Every employee could open the folder through that link. Copilot made it findable.

**Fix.**

1. Remove the link and restore inheritance on the folder, then move the folder to the HR site with its own group.
2. Apply a library default label **Highly Confidential \ HR** with encryption that grants EXTRACT only to the HR group.
3. Run a site access review for the finance site so the owner confirms the remaining unique permissions [2].
4. Check the DSPM data risk assessment for other sites with organization-wide links on sensitive files [5].

**Verification.** The same prompt from the same user now returns no HR content, and the next audit record shows no access to the HR library.

## Worked example: the blind spot in regional reporting

*Illustrative.* A COO asks Copilot for a summary of quarterly results by region. The answer covers three of five regions. The two missing regions store reports in sites where each country lead created a custom permission group, and the COO is in neither.

The wrong fix is to share both libraries with "Everyone except external users". The right fix is a role group, for example "Exec Readers - Regional Reporting", added as visitors to all five regional sites, managed in Entra and reviewed quarterly. Copilot's answer becomes complete without widening access for anyone else.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Testing Copilot as an admin | Admin access hides both exposure and blind spots | Test with persona accounts per role |
| Treating Restricted Content Discovery as the fix | Permissions stay broken; users can still open files [2] | Use it as interim, then fix access |
| Relying on site labels | Container labels don't label the files inside [3] | Library defaults and auto-labeling |
| Restricted Editor for "can edit but no Copilot" without telling users | Users can't get summaries and work around it [3] | Document the effect in the label description |
| Fixing blind spots with org-wide links | Creates the next exposure | Add a reviewed role group |
| Investigating by asking users | No evidence | Use `AccessedResources` in the audit log [4] |
| Ignoring meeting and chat content | Labels there aren't recognized by Copilot [3] | Control membership of meetings and chats |

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| Copilot permission model | User's own permissions; no extra access through the license | [1] |
| EXTRACT requirement | Without EXTRACT, Copilot doesn't summarize encrypted content, only links to it | [3] |
| Copilot audit | Part of Audit (Standard), logged automatically when auditing is on | [4] |
| Non-Microsoft AI app audit | Pay-as-you-go billing, retained 180 days | [4] |
| DSPM default data risk assessment | Weekly, top 100 SharePoint sites by usage | [5] |
| DSPM custom assessment results | Expire after 30 days; item-level scanning for SharePoint sites needs a registered Entra app | [5] |
| Risky AI usage policy | Needs browser extension on devices | [6] |

Two licensing notes for the tools in this unit. SharePoint Advanced Management features for Copilot deployments become available once the organization assigns at least one Microsoft Copilot license [12]. Organizations with Microsoft 365 E5 but without SharePoint Advanced Management can use the data access governance activity reports, up to 10,000 sites, but get no snapshot reports or remedial actions [9].

## FAQ

### Does Copilot respect SharePoint permissions?

Yes. Copilot retrieves data from Microsoft Graph and respects existing permissions, sharing settings and policies [2]. It only surfaces data the user can at least view [1]. That is exactly why wrong permissions are a risk: Copilot respects them too.

### Can Copilot see files I don't have access to?

No. Copilot works with your identity and your access [1]. But you may have access you don't know about, through a sharing link, a group or broken inheritance. Copilot finds those files for you.

### Why does Copilot show content that should be private?

Because someone, at some point, gave you access, often through an organization-wide link or an inherited permission on a folder. Check the cited file's access and fix the permission, not the prompt.

### Why does Copilot give incomplete answers?

Often because the relevant files sit in places you can't access, behind unique permissions or custom groups. Copilot can't use what you can't open. Fix it with a reviewed role group, not with a wider link.

### Does a sensitivity label stop Copilot from reading a file?

Only if the label encrypts the file and your rights don't include EXTRACT, or if a DLP policy for Copilot excludes that label [3][5]. A label without encryption doesn't stop Copilot from using the content for a user who can open the file.

### How can I see which files Copilot used in an answer?

Search the audit log for Copilot interactions and read the **AccessedResources** field. It lists each file, email or message Copilot accessed, with site URL and sensitivity label ID [4].

### Do labels on SharePoint sites protect the files in them from Copilot?

No. Container labels aren't inherited by the items inside [3]. Label the files with a library default label or an auto-labeling policy.

## Conclusion and next steps

Copilot permission inheritance is simple to state: Copilot sees what the user sees. The risk comes from the gap between what users can see and what they should see. Broken inheritance, organization-wide links and stale groups make that gap large and invisible. Copilot then turns the gap into answers: overexposure on one side, blind spots on the other.

Treat the problem with evidence. Measure what each role can reach, read `AccessedResources` when something goes wrong, use labels with EXTRACT control for the crown jewels, and rebuild access around role groups at the site level. Interim controls such as Restricted Content Discovery are useful, but only until permissions are fixed.

Next steps:

1. Pick three persona accounts and run five sensitive test prompts each. Record every cited file and how the persona had access.
2. Search the audit log for Copilot interactions in the last 30 days and filter **AccessedResources** for your Highly Confidential label ID.
3. Continue with unit 17 on [Copilot privacy, memory and Recall](https://www.m365.fm/learn/course/data-security-compliance-professional/windows-recall-vs-copilot-memory/), and later [unit 18 on data security for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/). Complete the [Data Security and Compliance Professional course](https://www.m365.fm/learn/course/data-security-compliance-professional/) with the final test.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026 in this session. (S) = opened today. Microsoft Purview pages are not published as public source files on GitHub, and the shared WebFetch budget ran out early in the session. Sources [3] to [6] were therefore read from the third-party mirror github.com/merill/purview-docs-mirror, which stores the Learn pages as Markdown (CC BY 4.0); dates are the `ms.date` or crawl `updatedAt` of the mirrored file. All other sources were opened directly on Microsoft Learn with WebFetch.

1. Data, privacy, and security for Microsoft 365 Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (S)
2. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
3. Considerations for Microsoft Purview to manage Microsoft 365 Copilot (ms.date June 30, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/ai-m365-copilot-considerations.md). Published page: https://learn.microsoft.com/en-us/purview/ai-m365-copilot-considerations (S)
4. Audit logs for Copilot and AI applications (ms.date August 26, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/audit-copilot.md). Published page: https://learn.microsoft.com/en-us/purview/audit-copilot (S)
5. Prevent oversharing with data risk assessments from Data Security Posture Management (last updated May 1, 2026; mirror updatedAt June 25, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/data-security-posture-management-oversharing.md). Published page: https://learn.microsoft.com/en-us/purview/data-security-posture-management-oversharing (S)
6. Insider risk management policy templates (updatedAt May 5, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/insider-risk-management-policy-templates.md). Published page: https://learn.microsoft.com/en-us/purview/insider-risk-management-policy-templates (S)
7. Secure and govern Microsoft Copilot: Foundational deployment guidance (Microsoft 365 Copilot deployment blueprint for oversharing; last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-blueprint-oversharing (S)
8. What is permissions inheritance? (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/what-is-permissions-inheritance (S)
9. Data access governance reports for SharePoint sites (last updated July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports (S)
10. Sharing and permissions in the SharePoint modern experience (last updated October 9, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions (S)
11. Usage rights and descriptions for Azure Rights Management (last updated August 28, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/rights-management-usage-rights (S)
12. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Petri "Copilot Didn't Overshare Your Data. Your Permissions Did", Orchestry "Microsoft 365 broken permissions Copilot risks", AvePoint "How to Audit Microsoft 365 Permissions Before Rolling Out Copilot", Tech Community "Mitigate oversharing to govern Microsoft 365 Copilot and agents".

# Editorial notes

- Written without a pre-written source article, from Microsoft Learn research, course data and the English summary and German transcript of 189l84VzEuQ (chapter "Blind spots from broken permissions").
- Video check: MkUG2b_OsVY "Microsoft Copilot Security: Why Your Data Permissions Are Dangerous" (54:31) has no transcript or summary in repo data; the article describes it only by title and core message and doesn't quote it. An editor should watch it and add flags. 189l84VzEuQ is current on blind spots; its "Azure AD" wording is now Microsoft Entra ID; its Power Automate and naming chapters belong to the Copilot Productivity course and are not repeated.
- Overlap control: the same two videos are used in M365 Administration Professional (copilot-security-permissions) and Copilot Productivity Professional (copilot-business-data-permissions). This article targets "Copilot permission inheritance" and goes deeper on inheritance mechanics, label/encryption rules, audit evidence and the blind-spot failure; DAG report walkthroughs, site access reviews and RCD steps are left to unit 13 and the admin article. Consider cross-linking from those two articles.
- Permission level names: confirmed on Microsoft Learn in Round A [11]: the rename applies to the Purview portal and Office for Windows 2411+ dialogs; other apps keep the old names. [3] names Editor and Owner as the EXTRACT levels.
- Not stated by Microsoft (our recommendations): the four "why AI raises the risk" points, threat cases, persona testing, the design rules table framing, the order of work (built on [7]), removing RCD after the fix, both worked examples (illustrative companies).
- [7] does not mention broken inheritance or removing interim protections; the article does not attribute those to it.
- Audit search: [4] (reopened on Learn in Round A) names Operation and RecordType `CopilotInteraction` and Workload `Copilot`, entered in the **Activities - operation names** field; it gives no friendly activity name, so the article uses the operation name.
- Volatile, recheck: SAM included with Copilot licenses [12]; DAG licensing with E5 [9]; Risky AI usage requirements [6].

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1] to [10]. [3] to [6] via the purview-docs-mirror (labelled fallback, WebFetch hourly limit).
- Word count (`wc -w`, H1 to end of conclusion): 4,599.
- Internal links: course page (2x), unit 15 (previous, 2x), unit 17 (next, 2x), units 6, 12, 13, 14, 18; M365 Administration Professional Copilot security article; entities semantic-index, permission-inheritance, oversharing, least-privilege, mirko-peters.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Reopened on Microsoft Learn: [2], [3], [4], [5], [9], plus new [11] (usage rights) and [12] (SAM licensing). Quotes on EXTRACT, label inheritance, container and meeting labels, user-defined permissions, risk signals, RCD, RAC and archive confirmed.
- Permission level rename now sourced on Learn [11], with the note that other apps keep the old names.
- Audit step 1 now names the documented filter values (`CopilotInteraction`, workload `Copilot`) [4].
- DAG report name corrected to "Site permissions for users"; the unsupported claim about SharePoint groups as input removed [9]. [9] title and date corrected (July 30, 2026).
- SAM licensing line now cites the licensing page [12] ("at least one Microsoft Copilot license"), consistent with units 13 and 14; [5] title aligned.
- Open: video MkUG2b_OsVY still has no summary or transcript in repo data (checked data/course_videos.json, video_seo, transcripts/de); an editor should watch it. [6] still read from the mirror only.
- Word count: 4,595.

### Round B: critic/SEO/expert 2026-12-04

- Search intent, short answer, FAQ (7), course page (2x), prev/next links checked: OK. No content changes needed; article is at the cap.
- Reopened [2] and [7] on Microsoft Learn: titles updated to the current page titles, identical to unit 13 ([2] and [1] there); [7] quotes and three pillars confirmed. Competitive analysis uses the current [2] title.
- Removed a stray blank line; meta character counts corrected.
- Word count: 4,595.
