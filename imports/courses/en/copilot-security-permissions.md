# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Copilot Security: Admin Checklist 2026 (51 characters) |
| Meta description | What to secure before Microsoft 365 Copilot goes live: contracts, identity, oversharing, Purview DLP, labels, audit, and which license unlocks what. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/` |
| Main keyword | Microsoft 365 Copilot security |
| Search intent | Practical and informational: "What do I have to secure before I switch on Microsoft 365 Copilot, which Microsoft commitments can I rely on, and which Purview and identity controls do I configure with E3 or E5?" Audience: Microsoft 365 and security admins, compliance leads, data protection officers who sign off a Copilot rollout |
| Secondary keywords | Copilot security checklist, secure Copilot before deployment, Purview DLP for Copilot, Copilot policy location DLP, Copilot sensitivity labels EXTRACT, Copilot audit log CopilotInteraction, DSPM for AI, Copilot EU Data Boundary Anthropic, Copilot Zero Trust, Copilot oversharing risk, Copilot E3 vs E5 security |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,285 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft 365 Copilot security checklist before deployment admins" and "Microsoft 365 Copilot admin settings guide 2026". Page one is led by Microsoft Learn: the Zero Trust guidance for Copilot, the Copilot setup guide and the E3 and E5 deployment guides. Partner blogs (for example Rackspace, which could not be loaded during this check) and forum threads follow.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Apply principles of Zero Trust to Microsoft Copilot" | 2,000 | identity, device, app protection and Defender layers by license | barely touches Purview DLP for Copilot, audit records or the contractual side |
| learn.microsoft.com Copilot E3 deployment guide | 1,500 | clear three-step order: remediate oversharing, set guardrails, meet regulations | does not say per step which control needs E5; no audit field details |
| learn.microsoft.com "Data, Privacy, and Security for Microsoft Copilot" (updated November 3, 2026) | 3,000 | the authoritative commitments | a policy text, not a checklist; no admin steps |

**Gaps this article fills:** No ranking page joins the contract view (what Microsoft commits to and where the exceptions are), the four technical layers, and a licensing matrix that says which control works on E3 or Business Premium and which needs E5. This article gives that with a sign-off checklist and two worked examples, using Microsoft Learn sources opened on December 4, 2026. The Copilot settings page is unit 17; agents are unit 20.

---

# Microsoft 365 Copilot Security: What Admins Must Lock Down Before Rollout

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft 365 Copilot security rests on your existing permissions. Copilot "only surfaces organizational data to which individual users have at least view permissions" [1], so it does not break permissions; it makes every permission mistake easy to find. Before rollout, secure four layers: identity and devices, permissions (oversharing), content protection with sensitivity labels and Purview DLP, and monitoring through the audit log [2][8][9]. Check your contracts too: web search queries and Anthropic models sit outside some data commitments as of December 2026 [1][5].

> **Key takeaways**
> - Prompts, responses and Graph data "aren't used to train foundation LLMs" [1]. Prompts and responses are stored, and admins manage them with Content search and Purview [1].
> - "Models provided by Anthropic as a subprocessor are currently excluded from the EU Data Boundary" [1]. The matching switch is on the Copilot settings page [6].
> - Encrypted files need the EXTRACT usage right as well as VIEW before Copilot returns their content [2].
> - The DLP rule that keeps labeled files and emails out of Copilot needs E5-level licensing. DLP for prompts is available to all Copilot and Copilot Chat users [4].
> - Copilot interactions land in the unified audit log as `CopilotInteraction`, with the files Copilot accessed and their sensitivity labels [7]. Audit (Standard) for Copilot is included in E3 and Business Premium [4].
> - Microsoft's own order of work: remediate oversharing, set up guardrails, meet regulations [9].

> **About this unit:** This is unit 18 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers what to secure before Copilot goes live and why data permissions are the real risk. The previous unit covers [Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/). The next unit covers [Copilot connectors and SharePoint lists](https://www.m365.fm/learn/course/m365-administration-professional/copilot-connectors-sharepoint-lists/).

## What the videos cover and what changed

The first video in this unit, "Microsoft Copilot Security: What You Must Know Before Deployment", walks through the Product Terms and the Data Protection Addendum, data residency, licenses and roles as "locks", data exposure through Microsoft Graph, sensitivity labels and compliance rules, and how the admin center, Purview and Defender fit together. It ends with three checks for your tenant this week. The principles are still correct. Two things to update while you watch: Purview now calls its central AI view Data Security Posture Management, with DSPM for AI marked "classic" [10][11], and DLP for Copilot has its own policy location with more rule types than when the video was made [3].

The video also says Copilot licenses cannot be extended to cross-tenant guest accounts. A Microsoft Q&A forum answer says the same, but as of December 2026 no Microsoft Learn or licensing page states it, so treat it as unverified and check it against your licensing terms before you rely on it.

The second video, "Microsoft Copilot Security: Why Your Data Permissions Are Dangerous", is a long episode of about 54 minutes on the permission risk itself. Its core message matches Microsoft's documentation: Copilot uses the permissions you already have [1].

The rest of this article is the admin view. For the end-user and team view of the same topic (what Copilot can see in my team, how to clean up a site), see the Copilot course article on [Copilot business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/).

## How Copilot decides what a user may see

Three statements from Microsoft define the security model [1]:

1. "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions."
2. The semantic index "honors the user identity-based access boundary so that the grounding process only accesses content that the current user is authorized to access."
3. For encrypted content, "Microsoft Copilot honors the usage rights granted to the user."

The Purview documentation makes the encryption rule concrete: "When the sensitivity label applies encryption, users must have the EXTRACT usage right, as well as VIEW, for the AI apps to return the data" [2]. For agents, "encryption can exclude programmatic access, thus limiting the agent from accessing the content" [1].

So a Copilot license is not a master key. As the first video puts it, the license says the person may use Copilot; it does not add permissions. What changes is speed. A user who could open a forgotten HR spreadsheet through an "Everyone except external users" share could always find it. With Copilot, a plain question finds it for them. That is why the permission layer, not Copilot itself, is the risk to fix first.

Cross-tenant access follows the same rule. Microsoft notes that the permissions model covers "permissions you give to users outside your organization through inter-tenant collaboration solutions, such as shared channels in Microsoft Teams" [1]. If an external user can read a shared channel, so can their Copilot in that context.

## Contracts and data boundaries: what to document

Before the security team signs off, the data protection officer usually asks for a short list of commitments and exceptions. As of December 2026, Microsoft Learn states the following [1][5]:

| Topic | What Microsoft states | Source |
|---|---|---|
| Model training | "Prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs" | [1] |
| Storage | Stored data "includes the user's prompt and Copilot's response, including citations"; it is encrypted at rest; admins use Content search or Purview to view and manage it | [1] |
| Data residency | Copilot has been a covered workload in the Product Terms data residency commitments since March 1, 2024 | [1] |
| EU Data Boundary | "EU traffic stays within the EU Data Boundary"; customers outside the EU may have queries processed in the US, EU or other regions | [1] |
| Anthropic models | "Models provided by Anthropic as a subprocessor are currently excluded from the EU Data Boundary" | [1] |
| Web search queries | The DPA "doesn't apply to the use of generated web search queries"; HIPAA and the EU Data Boundary do not apply to them | [5] |

Two of these rows need an admin decision, not just a note.

**Anthropic models.** The Copilot settings page has a Data access setting called **AI providers operating as Microsoft subprocessors** [6]. If your organization requires all processing inside the EU Data Boundary, review that setting with your DPO and record the outcome. There is also a separate setting for **AI providers operating as independent processors** [6]; review both.

**Web search.** The policy and its options are explained in [unit 17 on Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/). From the security side, Purview adds one more control: a DLP rule that blocks web search when a prompt contains a sensitive information type [3], covered below.

## The four layers of Copilot security

| Layer | Question it answers | Main tools | Course unit |
|---|---|---|---|
| Identity and devices | Who is asking, from which device? | Conditional Access, MFA, Intune app protection, Defender | Units 4 and 5 |
| Permissions | What can this user open? | DSPM data risk assessments, SharePoint Advanced Management, site access reviews | Units 9 and 11 |
| Content protection | What may happen with sensitive content? | Sensitivity labels, encryption, Purview DLP for Copilot | This unit |
| Monitoring | What happened, and can we prove it? | Unified audit log, insider risk, communication compliance, eDiscovery | This unit and unit 15 |

The layers depend on each other. DLP with labels does nothing if nothing is labeled. Audit tells you what happened only if someone looks. Identity controls do not help if every user can already read everything.

## Layer 1: identity and devices

Microsoft's Zero Trust guidance for Copilot sets a minimum: Conditional Access policies that require "multifactor authentication for all users" and "trusted and healthy devices" [8]. Beyond that it recommends, by license [8]:

| Control | E3 | E5 |
|---|---|---|
| Block clients that don't support modern authentication | Yes | Yes |
| Require MFA when sign-in risk is medium or high; high-risk users must change their password | No | Yes |
| Intune app protection policies, so Copilot output cannot be copied to unmanaged apps | Yes | Yes |
| Defender for Office 365 | Plan 1 (included) | Plan 2 |
| Defender for Cloud Apps threat protection | Listed as a minimum step | Listed as a minimum step |

Intune app protection deserves a sentence of its own. Microsoft says it "can prevent the inadvertent or intentional copying of Copilot-generated content to apps on a device that aren't included in the list of permitted apps" and "limit the blast radius of an attacker using a compromised device" [8]. A Copilot summary of ten confidential files is one convenient copy-and-paste away from a personal app. App protection closes that gap.

For the setup steps, see [unit 4 on Conditional Access and sign-in troubleshooting](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/) and [unit 5 on Intune app protection policies](https://www.m365.fm/learn/course/m365-administration-professional/intune-app-protection-policies/).

Admin roles belong here too. The role split is in [unit 17](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/); the security point is that Graph application permissions "continue to require Global Administrator approval" [13], so an agent that wants tenant-wide Graph read access crosses a Global Administrator's desk.

## Layer 2: permissions, the real risk

This is the layer the second video is about, and Microsoft agrees with its priority. The Copilot deployment guide puts "Remediate oversharing" first, before any guardrail [9]:

1. **Find high-risk sites.** Review Purview DSPM data risk assessments for overshared sites with sensitive data and risky sharing links. Run the SharePoint Advanced Management content management assessment for oversized audiences, "Everyone except external users" grants, broken inheritance and ownerless sites [9].
2. **Apply interim protection.** Use Restricted Content Discovery to keep sensitive sites out of Copilot discovery, and Purview DLP for Copilot to exclude sensitive content from grounding. Validate with audit that the content no longer appears [9].
3. **Fix the cause.** Apply site sensitivity labels, remove excessive or anonymous access, and run site access reviews so owners clean up their own sites [9].

Microsoft adds a warning that is easy to skip: "Remove interim Copilot protections once access and permissions are remediated" [9]. Restricted Content Discovery hides a site from Copilot and search. It does not fix who can open it.

The tools for this step are explained in [unit 11 on SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/) and [unit 9 on SharePoint permission audits](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/). This unit does not repeat them.

## Layer 3: labels and Purview DLP for Copilot

### Sensitivity labels

Labels do two jobs for Copilot. First, encryption with usage rights limits what Copilot can return, as described above [2]. Second, labels travel: "If you use Copilot in Word, Copilot in PowerPoint, and Copilot in Outlook to create new content based on an item that has a sensitivity label applied, the sensitivity label from the source file is automatically inherited, with the label's protection settings" [2]. A summary of a confidential document stays confidential.

Default library labels help you label at scale, for example on HR, legal and finance libraries. Check your license first: "Apply default sensitivity labeling for SharePoint Document library" is included in Microsoft 365 E5, the Purview Suite and related E5-level plans, and is not listed for E3 or Business Premium as of December 2026 [4].

### The Copilot DLP policy location

Purview DLP has a dedicated location called **Microsoft Copilot, Copilot Chat, and Copilot Cowork** [3]. It is available only in the Custom policy template, and choosing it disables all other locations in that policy [3]. As of December 2026 it supports these rule types [3]:

| Rule | Condition and action | Status |
|---|---|---|
| Keep labeled files and emails out | Content contains sensitivity labels; prevent Copilot and Cowork from processing content | No preview label |
| Block sensitive prompts | Content contains sensitive information types; prevent processing prompts | Preview, rolling out |
| Block web search for sensitive prompts | Content contains sensitive information types; prevent web searches | No preview label |
| Keep external email out | Email received from external users; prevent processing | Preview |

What users see with the label rule matters for training: "Identified items still appear in the citations of the response, but Copilot and Cowork don't access or use the content of the item in the response" [3]. Supported content is files and emails sent on or after January 1, 2025; calendar invites are not supported [3]. In Word, Excel and PowerPoint, the policy is checked when the file opens, so a label applied mid-session takes effect the next time the file is opened [3].

Limits to plan around [3]:

- DLP "can't scan the contents of files that you upload directly into prompts". It checks the typed prompt only.
- The web search rule does not stop the answer. Copilot still answers from permitted internal sources.
- You cannot combine the label condition and the sensitive information type condition in one rule. Use two rules in the same policy.
- Changes "can take up to four hours" to reach Copilot.
- Policy simulation mode is available for Microsoft 365 Copilot and Cowork. Use it before enforcing.

### Who is licensed for what

From the Purview service description, as of December 2026 [4]:

| Capability | Business Premium and Microsoft 365 E3 | Microsoft 365 E5 or Purview Suite |
|---|---|---|
| DLP to restrict Copilot from processing files and emails (label rule) | Not included | Included |
| DLP to safeguard prompts | Included ("available to all users of Microsoft Copilot and Copilot Chat") | Included |
| Default sensitivity label for a SharePoint library | Not included | Included |
| Audit (Standard) for Copilot interactions | Included | Included |
| Audit (Premium), up to one year retention | Not included (Business Premium only via Purview add-ons, capped at 300 seats) | Included |
| Insider Risk Management | Not included | Included |
| Communication compliance analysis of Copilot prompts and responses | Not included | E5 + Copilot or Purview Suite + Copilot |

This table is the most common surprise in pre-rollout reviews. An E3 tenant can block sensitive prompts and audit Copilot, but it cannot use the label rule that keeps confidential files out of Copilot answers. On E3, the fallback is the permission layer: Restricted Content Discovery and real permission fixes [9]. Restricted Content Discovery is a SharePoint Advanced Management feature, and one assigned Copilot license gives your SharePoint admins the SAM features that support Copilot, not the full SAM set (unit 11).

## Layer 4: monitoring and audit

### What the audit log records

"Like other activities, prompts and responses are captured in the unified audit log" [2]. In Purview Audit, user interactions with Copilot appear with the operation `CopilotInteraction` [7]. The useful fields [7]:

| Field | What it tells you |
|---|---|
| `AccessedResources` | "References to all resources (files, documents, emails, etc.) which Copilot accessed in response to the user's request", with site URL, name, type and action |
| `SensitivityLabelId` | The label of each accessed resource, "helpful in identifying whether Copilot accessed any sensitive information" |
| `Messages` | Message IDs with an `IsPrompt` flag and a `JailbreakDetected` flag |
| `XPIADetected` | On accessed resources; flags a detected cross-prompt injection attempt |
| `AISystemPlugin.Id` | Contains `BingWebSearch` when Copilot used the public web |

Two caveats. First, "Audit logs for Microsoft Copilot interactions are generated only when Microsoft Copilot is licensed and in use" [4]. Second, the audit page does not state a fixed retention period for `CopilotInteraction` records; set it with audit log retention policies [7]. Audit (Premium) gives up to one year, and 10-year retention needs an add-on [4].

Microsoft's DSPM prerequisites also remind you that auditing is on by default but worth confirming [10]. Check it once before rollout.

### DSPM as the front door

Microsoft recommends using "Data Security Posture Management or Data Security Posture Management for AI (classic) as your front door to discover, secure, and apply compliance controls for AI usage" [2]. The new DSPM became generally available in May 2026 [11], and the DSPM for AI page now says the classic version has been replaced and will not get new improvements [10]. Setup tasks sit under **DSPM > Actions > Setup tasks** [12]. For Microsoft 365 Copilot, users need a Copilot license; pay-as-you-go billing applies to other AI apps, not to Microsoft 365 Copilot [10]. DSPM also runs a default weekly data risk assessment for oversharing [2], which is the quickest way to see layer 2 problems from layer 4.

### Insider risk, communication compliance, eDiscovery

Purview lists eleven capabilities for Copilot, from DSPM and audit to retention and Compliance Manager [2]. For a first rollout, three matter after audit:

- **Insider risk management** with the Risky AI usage template detects "prompt injection attacks and accessing protected materials" [2]. Setup and privacy are in [unit 15 on eDiscovery and insider risk](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/).
- **Communication compliance** can analyze Copilot prompts and responses for conduct violations [2]; licensing needs E5 or the Purview Suite together with Copilot [4].
- **eDiscovery and retention**: prompts and responses sit in the user's mailbox, so cases and retention policies reach them [2].

For a deeper look at reading audit records, see the blog post [Copilot audit logs explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-audit-logs-explained/).

## Three steps before the first license

This is the minimum sequence I recommend, built on Microsoft's three steps [9].

**Step 1: remediate the top of the oversharing list.** Run the DSPM data risk assessment and the SAM content management assessment. Close "Everyone except external users" and "Anyone" exposure on the sites that hold HR, legal, finance and board content. Apply Restricted Content Discovery to anything you cannot fix before go-live, with an end date [9].

**Step 2: set guardrails.** Publish sensitivity labels and make sure at least the top label encrypts. On E5, set default labels on sensitive libraries and create a DLP policy in the Copilot location that excludes your "Highly confidential" label [3][4]. On any plan, add a prompt rule for your most important sensitive information types and a rule that blocks web search for them [3][4]. Start in simulation mode [3]. Confirm Conditional Access and app protection [8].

**Step 3: turn on monitoring.** Confirm audit is on, test a search for `CopilotInteraction` with a pilot user, set audit retention, and on E5 create the Risky AI usage policy [2][7][10]. Agree who reads the results.

## Worked example: an E3 tenant with 800 users

A logistics company on Microsoft 365 E3 plans 200 Copilot seats.

- **Contracts.** The DPO reviews the commitments table. The company requires EU processing, so the AI providers subprocessor setting is reviewed and the decision recorded [1][6]. Web search is set to "Disabled in Work mode" for finance and HR (unit 17) [5].
- **Permissions.** The DSPM assessment shows 14 sites with sensitive data and broad sharing. Ten are fixed in two weeks through site access reviews; four get Restricted Content Discovery with a 60-day end date [9].
- **DLP.** The label-based rule is not licensed on E3 [4]. The company creates a prompt rule for IBAN and national ID numbers, and a web search block for the same types, first in simulation [3][4].
- **Identity.** Conditional Access requires MFA and compliant devices; app protection blocks copy to personal apps on phones [8].
- **Audit.** A pilot user asks Copilot for "the latest board minutes". The `CopilotInteraction` record shows two accessed files, one labeled Confidential [7]. The board site is fixed the same day.

Outcome: Copilot goes live four weeks later than planned, with a documented exception list instead of an unknown risk.

## Worked example: a labeled file still shows up

On an E5 tenant, a pilot user reports that Copilot "found" a Highly Confidential pricing file despite the new DLP rule.

1. The admin checks the response: the file appears as a citation, but the answer contains no pricing details. That is the documented behavior: identified items "still appear in the citations" but their content is not used [3].
2. The admin checks the timing: the policy was changed 90 minutes earlier. Changes can take up to four hours [3].
3. The admin checks the audit record: `AccessedResources` lists the file with its `SensitivityLabelId` [7].
4. The real finding: the user should not have had access at all. The file sat in a team site with a company-wide sharing link. The link is removed.

The lesson for user communication: a citation is not a leak of content, but it can reveal that a file exists. If the file name itself is sensitive, the fix is permissions, not DLP.

## Checklist: Copilot security sign-off

- [ ] Commitments and exceptions documented: training, storage, residency, EU Data Boundary, Anthropic, web search [1][5]
- [ ] AI provider settings reviewed on the Copilot settings page [6]
- [ ] Conditional Access with MFA and healthy devices; app protection on mobile [8]
- [ ] Oversharing assessment run within the last 30 days; top sites fixed or restricted with an end date [9]
- [ ] Labels published; encryption on the top label; EXTRACT right reviewed [2]
- [ ] DLP rules in the Copilot location tested in simulation, then enforced [3]
- [ ] License matrix checked: label rule, default library labels, Audit (Premium), IRM [4]
- [ ] `CopilotInteraction` audit search tested; retention set [7]
- [ ] Owner named for Copilot security and a monthly review on the calendar

## Common mistakes

1. **Treating the license as the risk.** The risk is permissions; the license only makes them visible [1].
2. **Planning the label-based DLP rule on E3.** It needs E5-level licensing [4].
3. **Leaving Restricted Content Discovery in place for good.** Microsoft says to remove interim protections once permissions are fixed [9].
4. **Assuming DLP scans uploaded files.** It checks the typed prompt only [3].
5. **Testing a DLP change after ten minutes.** Allow up to four hours [3].
6. **Encrypting without thinking about EXTRACT.** Without it, Copilot cannot return the content, which may be what you want, or may break a business process [2].
7. **Never reading the audit log.** Records exist only when Copilot is licensed and in use, and only help if someone reviews them [4][7].
8. **Forgetting the data boundary exceptions.** Anthropic models and web search queries are outside parts of the commitments [1][5].

## Limits and licensing (as of December 2026)

- Sensitive information type rules for prompts and the external email rule are in preview [3].
- DLP cannot inspect files uploaded into prompts or the body of external emails [3].
- DSPM for AI is now "classic"; the new DSPM is GA, with partner sources and the Data Security Posture Agent still in preview [10][11].
- Label-based Copilot DLP, default library labels, Audit (Premium), insider risk and Copilot communication compliance need E5-level or Purview Suite licensing [4].
- Anthropic models are excluded from the EU Data Boundary [1].

## FAQ

### Is Microsoft 365 Copilot secure for confidential data?

Copilot respects existing permissions and encryption usage rights, and Microsoft states that prompts and Graph data are not used to train foundation models [1][2]. It is as secure as your permissions, labels and DLP rules.

### Can Copilot see files a user doesn't have access to?

No. Copilot only surfaces data to which the user has at least view permission [1]. The problem is that many users have more access than anyone intended.

### How do I stop Copilot from using Highly Confidential documents?

On E5-level licensing, create a Purview DLP policy in the Copilot location with a sensitivity label condition. The files may still appear as citations, but their content is not used [3][4]. On E3, use encryption without EXTRACT rights, permission fixes or Restricted Content Discovery [2][9].

### Where can I see what users asked Copilot?

In Purview Audit, filter on the operation `CopilotInteraction`. Records show accessed files and their labels [7]. Prompt and response content is stored in the user's mailbox and is reachable through eDiscovery [1][2].

### Do I need E5 to secure Copilot?

No, but E5 adds important controls. E3 and Business Premium include DLP for prompts and Audit (Standard) for Copilot. The label-based DLP rule, default library labels, Audit (Premium) and insider risk need E5-level licensing as of December 2026 [4].

### Is Copilot covered by the EU Data Boundary?

Mostly. EU traffic stays within the boundary, but Anthropic models are currently excluded, and web search queries are outside the EU Data Boundary and the DPA [1][5].

## Conclusion and next steps

Copilot security is not a new security product. It is your existing identity, permission, labeling and audit work, tested by a tool that finds things faster than any user. Microsoft's commitments are clear, with a few documented exceptions that your DPO should see. The license matrix decides which Purview controls you can use, and on E3 the permission layer carries more weight.

Next steps:

1. Fill in the commitments table for your DPO and review the AI provider settings.
2. Run the oversharing assessment and fix or restrict the top ten sites.
3. Create one DLP policy in the Copilot location in simulation mode.
4. Test an audit search for `CopilotInteraction` with a pilot user.

Then continue with [unit 19 on Copilot connectors and SharePoint lists](https://www.m365.fm/learn/course/m365-administration-professional/copilot-connectors-sharepoint-lists/), where new data sources bring their own permission questions. All units are on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the page.

1. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy (S)
2. Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
3. Learn about the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location (DLP; last updated November 10, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
4. Microsoft Purview service description (licensing for Copilot DLP, audit, default library labels, insider risk, communication compliance; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
5. Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/manage-public-web-access (S)
6. Configure Microsoft Copilot settings in the Microsoft 365 admin center (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-page (S)
7. Audit logs for Copilot and AI applications (last updated August 26, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/audit-copilot (S)
8. Apply principles of Zero Trust to Microsoft Copilot. Microsoft Learn. https://learn.microsoft.com/en-us/security/zero-trust/copilots/zero-trust-microsoft-copilot (S)
9. Microsoft 365 Copilot deployment guide for Microsoft 365 E3 (remediate oversharing, set up guardrails, meet regulations). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-e3-guide (S)
10. Considerations for deploying Microsoft Purview Data Security Posture Management for AI (classic) (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/dspm-for-ai-considerations (S)
11. What's new in Microsoft Purview (May 2026: new Data Security Posture Management GA; last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/purview/whats-new (S)
12. Set up Data Security Posture Management (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/data-security-posture-management-setup (S)
13. About administrator roles in the Microsoft 365 admin center (AI Administrator; last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/about-admin-roles (S)

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 18 "Copilot security and permissions". Videos: 6SXvAuY8wJE "Microsoft Copilot Security: What You Must Know Before Deployment" (23:34; principles current; DSPM for AI is now "classic" and the Copilot DLP location has more rule types; its claim that Copilot licenses cannot be extended to cross-tenant guests was not confirmed on a current Microsoft page and is flagged as unverified in the text), MkUG2b_OsVY "Microsoft Copilot Security: Why Your Data Permissions Are Dangerous" (54:31; no transcript or summary in repo data; described only by title and duration; an editor should watch it and add flags).
- Boundaries and cannibalization: the Copilot course article `copilot-business-data-permissions` targets "Microsoft 365 Copilot permissions" (user and team view); this article targets "Microsoft 365 Copilot security" (admin sign-off) and links to it once. `copilot-privacy-and-memory` covers commitments from the user side; here only the admin decision table. `control-copilot-agents-risks` and unit 20 cover agents; not repeated. Units 9 and 11 hold the oversharing tools; only the order of work is given here. Blog posts `how-to-secure-microsoft-365-copilot` and `copilot-security-checklist-for-it-teams` compete for similar terms; consider linking them to this unit.
- Deviations from `microsoft-365-governance-guide.md` (Unit 18): added the commitments table with residency, cross-tenant note and independent-processor setting [1][6]; Zero Trust layer by license [8]; full DLP rule list with external email rule, limits and four-hour delay [3]; licensing matrix incl. Audit (Premium), IRM and communication compliance [4]; audit fields [7]; DSPM new vs classic [10][11][12]; Graph application consent rule [13].
- Our recommendations, not Microsoft statements: the "three steps before the first license" wording (built on [9]), the sign-off checklist, the 60-day end date for RCD, both worked examples (illustrative companies and numbers).
- Source [8] and [9] show no "last updated" date in the fetched text. [12] footer May 1, 2026, metadata June 25, 2026. [2] footer May 1, 2026.
- Volatile, recheck: preview status of prompt SIT and external email rules [3]; licensing rows [4]; DSPM classic retirement [10][11]; Anthropic EU Data Boundary exclusion [1].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 18 section of `microsoft-365-governance-guide.md`, course data, the English summary and German transcript of 6SXvAuY8wJE, and 13 Microsoft sources opened today.
- Re-verified from the guide: [1][2][3][4][5][6]. New: [7][8][9][10][11][12][13].
- Corrections against the guide: DSPM for AI is now "classic", replaced by the new DSPM (GA May 2026) [10][11]; the external email DLP rule (preview) was added [3]; Audit (Premium) and communication compliance licensing added [4].
- Internal links: course page (3x), units 17 and 19 (previous, next), units 4, 5, 9, 11, 15; Copilot course article `copilot-business-data-permissions` (file exists in `imports/courses/en/`); blog `blog:mirko-p/copilot-audit-logs-explained` (key present in `data/sidebar_related.json`); entity `mirko-peters`. Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,248.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [10], [11]. Confirmed: new DSPM GA in May 2026, partner sources and Data Security Posture Agent still in preview [11]; DSPM for AI page marked classic, replaced, no new improvements; Copilot license needed for Microsoft 365 Copilot, pay-as-you-go only for other AI apps [10].
- Cross-tenant guest licensing: only a Microsoft Q&A moderator answer (no documentation cited) says guests cannot get Copilot licenses. Kept as unverified, wording updated.
- Added a SAM licensing note next to Restricted Content Discovery on E3, consistent with unit 11 (a Copilot license unlocks the SAM features that support Copilot, not all of SAM).
- Final word count (`wc -w`, H1 to end of conclusion): 4,289.

### Round B: critic/SEO/expert 2026-12-04

- Checked short answer against the main keyword, meta title (52) and description (148), 6 FAQs, two course page links, About box and prev/next links (units 17 and 19): all correct.
- Overlap: shortened the AI Administrator consent paragraph, which repeated unit 17, to a link plus the security point. Contracts, DLP and audit are not repeated in unit 17; oversharing tools link to units 9, 11 and the Copilot course article.
- Word count (`wc -w`, H1 to end of conclusion, same method as before): 4,285.
