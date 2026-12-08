# SEO metadata

| Field | Value |
|---|---|
| Meta title | DSPM for AI: Secure Copilot and AI Apps with Purview (52 characters) |
| Meta description | How Purview DSPM for AI works in December 2026: setup tasks, one-click policies, AI observability, audit, retention and eDiscovery for Copilot and AI apps. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/` |
| Main keyword | DSPM for AI |
| Search intent | Informational and how-to: "What is DSPM for AI in Microsoft Purview, what changed with the new DSPM, and how do I set it up so that Copilot and other AI apps stay under control?" Audience: security, compliance and data protection practitioners |
| Secondary keywords | Data Security Posture Management for AI, Purview DSPM, DSPM for AI one-click policies, AI observability Purview, Copilot audit log CopilotInteraction, Purview AI activity explorer, retention policy Microsoft Copilot experiences, eDiscovery Copilot activity, Purview pay-as-you-go AI apps, data risk assessments Copilot |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4581 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "DSPM for AI Microsoft Purview guide Copilot" and related queries. Page one is dominated by the Microsoft Learn page for DSPM for AI, Tech Community blog posts on DSPM for AI and AI data security, and partner blogs that walk through the classic portal.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Learn about DSPM for AI" | authoritative feature list, prerequisites | now labeled "classic"; does not explain the new DSPM or which pages moved |
| Tech Community posts on DSPM for AI | screenshots, announcements, product team voice | written at launch time; many describe the AI Hub or the classic portal; no operating model |
| Partner and consultant blogs | step-by-step clicks | usually stop at "turn on the one-click policies"; no audit retention, no retention timing, no licensing traps |

**Gaps this article fills:** It explains what "DSPM for AI" means after the May 2026 general availability of the new DSPM, maps every one-click policy to what it really does (and in which mode it starts), shows which audit record types and activity explorer events prove what happened in an AI interaction, covers the compliance side (audit retention, retention policies, eDiscovery) and lists the licensing and billing traps as of December 2026. DLP rules for Copilot are unit 5 of this course and oversharing remediation is unit 13; both are linked, not repeated.

---

# DSPM for AI: How to Keep Copilot and AI Apps Under Control with Microsoft Purview

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** DSPM for AI is the part of Microsoft Purview that shows how people use Copilot, agents and third-party AI apps, which sensitive data goes into them, and which policies protect that data. Since May 2026 it lives inside the new Data Security Posture Management (DSPM), which is generally available; the old pages are now called "DSPM for AI (classic)" [1][13]. You start in the Purview portal under **Solutions > DSPM**, complete the setup tasks, turn on the one-click policies you need and then work through the objective **Prevent data exposure in Microsoft 365 Copilot and Microsoft Copilot interactions** [1][3].

> **Key takeaways**
> - "DSPM for AI" is no longer a separate product. The current DSPM covers AI apps and agents through **AI observability**, objectives and the **AI activities** tab in activity explorer [1].
> - The setup task for auditing is the foundation. Without Purview Audit you see no Copilot prompts, responses or sensitive information types [2][3].
> - One-click policies are real DLP, insider risk, communication compliance and collection policies. Most start in audit or test mode, but some block users or turn on Adaptive Protection [4].
> - Third-party AI apps need the Purview browser extension or Edge integration, onboarded devices and pay-as-you-go billing. Sensitivity labels do not apply there [7].
> - Copilot interactions are logged as `CopilotInteraction` in Audit (Standard) at no extra cost; non-Microsoft AI apps are logged as `AIAppInteraction` under pay-as-you-go [8].
> - Retention for AI uses its own locations (Microsoft Copilot experiences, Enterprise AI apps, Other AI apps). A "delete after one day" policy can take about 16 days to finish [10].
> - Partner data sources and the Data Security Posture Agent are still in preview as of December 2026 [13].

> **About this unit:** This is unit 18 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit compared [Windows Recall and Copilot memory](https://www.m365.fm/learn/course/data-security-compliance-professional/windows-recall-vs-copilot-memory/) as privacy risks on the device and in the mailbox. This unit is the control room: how Purview sees, protects and governs AI use across the tenant. The next unit covers [data quality and AI regulation](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-quality-compliance/).

## Why Copilot needs a data security posture, not just permissions

Copilot does not create new access. It answers from what a user can already open. Microsoft states that AI apps supported by Purview use "existing controls to ensure that data stored in your tenant is never returned to the user or used by a large language model (LLM) if the user doesn't have access to that data" [5]. The problem is that "can already open" includes years of broad sharing links, inherited permissions and forgotten sites. A prompt such as "summarize everything about the reorganization" finds it.

The two videos of this unit make the same point from two sides. The first, on Copilot security risks, calls Copilot an "unauthorized auditor" and describes three failure patterns: overshared files, loosely bounded Copilot Studio agents and missing audit visibility. Its answer is label-first control, prompt-level DLP and audit-driven tuning. The second, on Purview for Copilot, follows a junior analyst who gets a forecast he should never have seen, then sets a rollout order: labels, audit and eDiscovery, audit retention, insider risk management.

Both videos remain sound as strategy. Neither mentions DSPM, which is now the front door for all of these controls [5].

A posture tool adds what permissions alone cannot give you: visibility into which AI apps and agents people use with which sensitive data, objectives that measure progress, recommended policies you can create in one click, and evidence for investigations [1][3][8].

## DSPM for AI in December 2026: what changed

| Name in the portal | Status as of December 2026 | Use it for |
|---|---|---|
| **DSPM** | Current version, generally available since May 2026 [13] | All new work: objectives, AI observability, data risk assessments, reports |
| **DSPM for AI (classic)** | Previous version, still accessible [1] | Existing workflows and documentation you already rely on |
| **Data Security Posture Management (classic)** | Previous version of general DSPM [1] | Legacy workflows |

Microsoft says about the current version: "Most new features will be added to this version only" [1]. The one-click policies originated in the classic version, which is why they still carry the prefix **DSPM for AI** [3][4].

### The main pages

The current DSPM has these pages, according to Microsoft Learn [1]:

| Page | What you find there |
|---|---|
| **Posture** | Key posture metrics, top objectives by risk, a data snapshot and a 30-day trend, plus suggested Security Copilot prompts |
| **Objectives** | Data security objectives with remediation plans, one-click policies and recommended actions |
| **AI observability** | Inventory of AI apps and agents with activity in the last 30 days, including Microsoft Agent 365, with high-risk counts and sensitive interactions |
| **Discover > Activity explorer** | The **AI activities** tab with AI website visits, prompts and responses, sensitive information types and DLP matches |
| **Discover > Data risk assessments** | Default and custom oversharing assessments |
| **Asset explorer** | Unlabeled or classified data by workload; the **Agent** tab hosts the Data Security Posture Agent (preview) |

The objective that matters most for this unit is **Prevent data exposure in Microsoft 365 Copilot and Microsoft Copilot interactions** [1]. Two others are closely related: **Prevent oversharing of sensitive data** and **Prevent exfiltration to risky locations**.

## Which AI apps Purview can see and protect

Purview groups AI apps into three categories. The category decides which controls work and what it costs [5].

| Category | Examples | How Purview gets the data | Notable limits |
|---|---|---|---|
| **Copilot experiences and agents** | Microsoft 365 Copilot, Security Copilot, Copilot in Fabric, Copilot Studio | Native integration; audit on by default | Copilot in Fabric and Security Copilot need a collection policy and the enterprise version of Purview data governance [2] |
| **Enterprise AI apps** | Microsoft Foundry, Entra-registered AI apps, ChatGPT Enterprise, Anthropic Claude (Enterprise) | Connectors, Entra registration, the Purview SDK | Entra-registered apps must integrate the Purview SDK for full support [2] |
| **Other AI apps** | ChatGPT, Google Gemini, Microsoft Copilot (consumer), DeepSeek | Browser activity, network integration | Pay-as-you-go billing required; sensitivity labels and label-free encryption not supported [7] |

Agents inherit the security and compliance capabilities of their parent AI app [5].

For "Other AI apps", most capabilities need the Microsoft Purview browser extension and onboarded devices. The exceptions are network data security through a SASE or SSE integration and browser data security through a direct Edge integration [7].

## How sensitivity labels shape Copilot answers

Labels are the strongest lever, and the second video is right to put them first. When a label applies encryption, the user needs the **EXTRACT** usage right in addition to **VIEW** before an AI app returns the data, and this also works for labeled files outside the tenant while they are open in an Office app [5]. One detail catches teams out: if sensitivity labels for Office files in SharePoint and OneDrive are not enabled, "the encrypted files that Copilot and agents can access are limited to data in use from Office apps on Windows" [5]. S/MIME-protected emails are not returned by Copilot at all [5].

Label design is covered in [unit 3 on sensitivity labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/). For DSPM, the key point is that DSPM measures label coverage and recommends labels. It does not replace a label taxonomy that people accept.

## Setting up DSPM for AI step by step

### Before you start

Check these prerequisites, all from Microsoft Learn [1][2]: a supporting license and region (see the Purview service description); the Entra **Compliance Administrator** role or the **Microsoft Purview Compliance Administrator** role group; Microsoft 365 Copilot licenses for Copilot and agent users; for Copilot in Fabric and Security Copilot, the enterprise version of Purview data governance and a collection policy; for other AI apps in Edge, the Edge configuration policy; and for item-level scanning, an Entra app registration.

If your tenant uses administrative units, note that restricted administrators see only data for users in their units, and they cannot create one-click policies, because those apply to all users [2].

### The setup tasks

When you open **Solutions > DSPM** for the first time, you are asked to accept initial setup tasks. Microsoft advises to "allow a day or so" before data appears [1]. All tasks live under **DSPM > Actions > Setup tasks** [3].

| Setup task | Why it matters for AI |
|---|---|
| Activate Microsoft Purview Audit | Required for Copilot prompts, responses and sensitive information type events; usually already on [2][3] |
| Extend insights for data discovery | One-click policies for visits to third-party AI sites and sensitive data sent to them [3] |
| Extend insights into sensitive data in AI interactions | Network collection policy through SASE or SSE [3] |
| Install Microsoft Purview browser extension | AI site visit detection, and endpoint DLP in Chrome [3] |
| Onboard devices to Microsoft Purview | Endpoint DLP can warn or block pasting sensitive data into AI sites [3] |
| Protect your data with sensitivity labels | Creates default labels if none exist [3] |
| Secure interactions from enterprise AI apps / in Microsoft Copilot experiences | Collection policies that make prompts and responses retainable and discoverable [3] |
| Set up pay-as-you-go billing | Required for some options [3] |
| Integrate with partner solutions (preview) | Non-Microsoft data sources through Sentinel data lake [3] |

### The one-click policies, and what they really do

This is where most rollouts go wrong. "One click" sounds harmless, but each click creates a real policy in another Purview solution. Here is the full list from Microsoft Learn [4], with the mode each policy starts in.

| Policy | Type | What it does | Starting mode and impact |
|---|---|---|---|
| DSPM for AI: Detect sensitive info added to AI sites | DLP | Discovers sensitive content pasted or uploaded to AI sites in Edge, Chrome and Firefox | Audit only, all users |
| DSPM for AI - Detect when users visit AI sites | Insider risk | Detects browser visits to AI sites | Detection |
| DSPM for AI - Detect risky AI usage | Insider risk | Calculates user risk from risky prompts and responses in Copilot, agents and other AI apps | Detection |
| DSPM for AI - Unethical behavior in AI apps | Communication compliance | Detects sensitive information in prompts and responses | All users |
| DSPM for AI - Capture interactions for Copilot experiences | Collection | Captures prompts and responses from Copilot in Fabric and Security Copilot | Capture |
| DSPM for AI - Detect sensitive info shared with AI via network | Collection | Detects sensitive data sent to AI apps through SASE or SSE | No content capture by default |
| DSPM for AI - Capture interactions for enterprise AI apps | Collection | Captures prompts and responses from ChatGPT Enterprise, Entra and Foundry apps | Capture |
| DSPM for AI - Detect sensitive info shared in AI prompts in Edge | Collection | Detects sensitive data in prompts to AI apps in Edge | Audit only, no content capture |
| DSPM for AI - Block sensitive info from AI sites | DLP | Block with override for elevated-risk users pasting or uploading to AI apps | Test mode; uses Adaptive Protection |
| DSPM for AI - Block elevated risk users from submitting prompts to AI apps in Microsoft Edge | DLP | Blocks elevated, moderate and minor risk users from prompting AI apps in Edge | Blocks (no test mode stated); also blocks unprotected browsers |
| DSPM for AI - Block sensitive info from AI apps in Edge | DLP | Inline detection of common sensitive information types, blocks the prompt | Blocks (no test mode stated); also blocks unprotected browsers |
| DSPM for AI - Protect sensitive data from Copilot processing | DLP | Blocks Microsoft 365 Copilot and agents from processing items with selected labels | Blocks Copilot for the labels you select |

Three warnings follow directly from Microsoft's own descriptions [4]:

1. **Adaptive Protection switches itself on.** For default policies that use it, "this capability is turned on if it's not already on, using default risk levels for all users and groups." If your insider risk team has not designed risk levels yet, that is a decision made by default. Read [unit 6 on insider risk management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-insider-risk-management/) first.
2. **The two Edge block policies include unmanaged apps.** Users in scope "will be blocked from using unprotected browsers." That is often the right outcome, but announce it.
3. **Network detection captures no content by default.** If you want prompts and responses for investigations, edit the collection policy and select content capture [2][4].

All one-click policies can be edited or deleted in their own solution area afterwards, for example to scope them to a pilot group [4].

The Copilot-specific DLP rules (labels, sensitive information types in prompts, web search blocking) are covered in depth in [unit 5 on DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/). Treat the one-click **Protect sensitive data from Copilot processing** policy as a starting point that you then tune there.

## What the audit log and activity explorer can prove

### Audit records for AI

Audit for Copilot needs no extra setup when auditing is on [8]. The records show who interacted, when and where, and which files, sites or other resources the AI used for the response [8]. If those files carry a sensitivity label, the label is recorded too [5].

| Record type | What it covers | Billing |
|---|---|---|
| `CopilotInteraction` | Microsoft-developed Copilots, including Microsoft 365 Copilot, Cowork and Security Copilot | Included in Audit (Standard), like Copilot Studio and Foundry apps [8] |
| `ConnectedAIAppInteraction` | Custom-built Copilots and connected third-party AI apps | Some scenarios pay-as-you-go [8] |
| `AIAppInteraction` | Non-Microsoft AI applications | Pay-as-you-go; retained for 180 days [8] |

One field deserves a place in every investigation runbook. If Copilot used the public web, the property `AISystemPlugin.Id` in the `CopilotInteraction` record contains `BingWebSearch` [8]. That is how you answer "did this prompt leave the tenant as a web query?"

### Check your audit retention

In Audit (Standard), records are kept for 180 days [9]. Audit (Premium) keeps Microsoft Entra ID, Exchange, OneDrive and SharePoint records for one year by default, but "audit records for all other activities are retained for 180 days by default" [9]. Plan as if Copilot interaction records follow that 180-day default. Without an audit log retention policy for them, a question about a prompt from eight months ago may have no audit answer.

Audit log retention policies can keep records up to one year, or up to 10 years for users with the 10-Year Audit Log Retention add-on license [9]. If you need longer, the Office 365 Management Activity API lets you export records to a SIEM [9].

### Activity explorer events

The **AI activities** tab in DSPM activity explorer shows four event types [2]:

| Event | Meaning | Requirement |
|---|---|---|
| AI interaction | A user interacted with an AI site; includes prompts and responses | Audit on for Microsoft 365 Copilot; a collection policy with content capture for other Copilots and non-Copilot apps. Unmanaged AI apps in Edge show text prompts only |
| AI website visit | A user browsed to an AI site | Browser extension or Edge integration |
| DLP rule match | A DLP rule matched during an AI interaction, including DLP for Microsoft 365 Copilot | An active DLP policy |
| Sensitive info types | Sensitive information types found in an AI interaction | Audit on for Microsoft 365 Copilot; no policy needed |

Known issues are worth knowing before you promise evidence to legal [2]: prompt and response text is not always displayed and can span consecutive entries; users without an Exchange Online mailbox show no prompt or response; and the sensitive information types event does not show the user risk level.

## Compliance: retention and eDiscovery for AI interactions

### Where prompts and responses live

"All user prompts and responses from AI applications are stored in a user's mailbox," in a hidden folder that users and admins cannot browse directly but compliance admins can search [10][11]. That design decides everything that follows: retention policies, holds and eDiscovery all work through the mailbox.

### Retention policies for AI

Retention for Copilot used to share the location **Teams chats and Copilot interactions**. New retention policies now use separate locations [10]:

- **Microsoft Copilot experiences:** Microsoft 365 Copilot, Security Copilot, Copilot in Fabric, Copilot Studio.
- **Enterprise AI apps:** Entra-registered AI apps, ChatGPT Enterprise, Microsoft Foundry.
- **Other AI apps:** ChatGPT, Google Gemini, Microsoft Copilot (consumer), DeepSeek.

Prompts and responses for Microsoft 365 Copilot and Copilot Studio are included automatically. Other Copilots and AI apps are only included "when they have a collection policy with the setting to capture content" [10]. In other words, a retention policy for "Other AI apps" retains nothing if no collection policy captures content.

Timing matters for deletion promises. A timer job evaluates items, typically every 1 to 7 days, and moves expired items to the hidden SubstrateHolds folder, where they stay at least one day before permanent deletion [10]. Microsoft's own example shows that a policy to delete after one day "could take 16 days before the message is permanently deleted so that it's no longer returned in eDiscovery searches" [10]. And: "Messages visible in your AI apps are not an accurate reflection of whether they are retained or permanently deleted" [10]. Verify with eDiscovery, not with the Copilot chat list.

You can also retain the files Copilot referenced. An auto-apply retention label policy with the option **Apply label to cloud attachments and links shared in Exchange, Teams, Viva Engage, and Copilot** keeps the file version at the time it was referenced [6]. Retention design in general is covered in [unit 8 on data lifecycle management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/).

### eDiscovery for AI

To find AI interactions in an eDiscovery case, select the user's mailbox as source and use **Add condition > Type > Contains any of > Copilot activity**. This condition "includes all Copilot and other AI application activity" [5]. For finer searches, each AI source has its own item class, for example `IPM.SkypeTeams.Message.Copilot.Studio.*` for Copilot Studio or `IPM.SkypeTeams.Message.Copilot.Fabric.*` for Copilot in Fabric [11].

Two rules from the eDiscovery documentation are important for data subject requests [11]:

- Before you can delete Copilot or other AI data from a mailbox, remove holds and retention policies on that mailbox. Otherwise the data you delete is retained.
- Copilot memory is stored as `IPM.Contact`. "Deleting a conversation or message from Microsoft Purview or eDiscovery doesn't delete the associated Copilot memory." [Unit 17](https://www.m365.fm/learn/course/data-security-compliance-professional/windows-recall-vs-copilot-memory/) covers memory in detail.

Case work itself is covered in [unit 10 on eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/).

### Communication compliance and Compliance Manager

Communication compliance can review prompts and responses with pseudonymized user names by default, and Compliance Manager offers regulatory templates for AI [5].

## Data risk assessments: the oversharing link

Data risk assessments answer "what could AI expose?" The details belong to [unit 13 on oversharing controls](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/), but four facts shape your DSPM plan [12]:

- A default assessment runs weekly for the top 100 SharePoint sites by usage. The first results take four days.
- Custom assessments show results after at least 48 hours and expire after 30 days; duplicate them to rerun.
- Item-level scanning with remediation (apply label, notify owner, remove sharing link) works for SharePoint only, with a current maximum of 10 sites. OneDrive is not supported for item-level scanning.
- Each location is scanned up to 200,000 items [12].

## Security Copilot and the posture agent

On the **Posture** page you can question your data in natural language with Security Copilot. Without a date range, only the last 10 days are used; the maximum lookback is 30 days [2]. The Data Security Posture Agent (preview) searches SharePoint, OneDrive, Teams, Exchange and Copilot interactions in natural language. Microsoft positions it "for pre-investigation checks rather than formal cases" [2]. Agent actions are audited, and you "review, approve, or customize automated actions taken by AI agents" [1]. Use both for triage, never as your only evidence.

## Worked example: DSPM for AI in the first 30 days

*Illustrative scenario.* A 2,500-user insurer licenses Microsoft 365 Copilot for 400 people in finance, claims and HR. The CISO wants proof that AI use is visible and controlled before the rollout widens.

**Week 1: foundations.** The compliance admin confirms Purview Audit is on and creates an audit log retention policy that keeps `CopilotInteraction` records for one year (the tenant has Audit Premium). They open **Solutions > DSPM**, accept the initial setup tasks and wait a day for data [1][9].

**Week 2: visibility without impact.** The team turns on only detection policies: **Detect sensitive info added to AI sites** (audit only), **Detect when users visit AI sites**, and **Detect sensitive info shared in AI prompts in Edge** [4]. Activity explorer shows 37 pastes of sensitive data into a consumer AI site in five days, mostly from claims.

**Week 3: decisions.** Before turning on **Detect risky AI usage**, the insider risk lead checks that Adaptive Protection risk levels are designed on purpose, because the one-click policies would otherwise switch them on with defaults [4]. The DLP admin scopes **Block sensitive info from AI apps in Edge** to the claims department and announces that unprotected browsers will be blocked for them. The **Protect sensitive data from Copilot processing** policy starts with the "Highly Confidential" label only.

**Week 4: compliance and proof.** The records manager creates a retention policy for the **Microsoft Copilot experiences** location (three years, then delete) and tells legal that deletions can take up to about two weeks to complete [10]. An eDiscovery test search with **Copilot activity** returns pilot prompts as expected [5]. The CISO gets a measurable posture with owners instead of a promise that "Copilot is safe".

## Common mistakes

- **Planning in the classic version.** New features land in the current DSPM only [1]. Use the classic pages only for what you cannot yet find in the new one.
- **Clicking every one-click policy on day one.** Some block users, some switch on Adaptive Protection [4]. Turn on detection first, enforcement after review.
- **Retention policies without collection policies.** For other Copilots and AI apps, retention covers nothing until a collection policy captures content [10].
- **Forgetting DSPM when nobody looks.** If no admin opens DSPM for more than 60 days, Microsoft pauses processing of Microsoft 365 data until someone returns [2]. Put a monthly review in a calendar.

## Limits and licensing (as of December 2026)

- **Status:** The new DSPM is generally available since May 2026. Partner data sources and the Data Security Posture Agent are preview [13].
- **License:** Neither the DSPM pages nor the Purview service description name a plan for DSPM itself; the service description only links to the DSPM for AI considerations page [2][14]. The license overview in [unit 1](https://www.m365.fm/learn/course/data-security-compliance-professional/what-is-microsoft-purview/) shows which underlying controls need E5-level licensing. Confirm entitlement with your licensing partner.
- **Copilot:** Users need Microsoft 365 Copilot licenses for Copilot and agent coverage [2].
- **Pay-as-you-go:** Required for "Other AI apps" [7], for audit of non-Microsoft AI apps (records kept 180 days, charged per audit record ingested) [8] and for some setup options [3].
- **Copilot in Fabric and Security Copilot:** need the enterprise version of Purview data governance and a collection policy [2]. That data governance is retiring: no new accounts, existing ones in maintenance mode through November 12, 2027, as Microsoft moves data governance to Fabric [15]. Confirm the path with Microsoft before you plan on it.
- **Audit retention:** 180 days in Audit (Standard); one year or ten years only with policies and the matching licenses [9].
- **Data risk assessments:** item-level scanning for 10 SharePoint sites, no OneDrive [12].

## FAQ

### What is DSPM for AI in Microsoft Purview?

It is the Purview capability to discover, protect and govern data used in AI apps and agents. Since the new DSPM became generally available in May 2026, DSPM for AI is part of it, and the older version is called DSPM for AI (classic) [1][13].

### Do I need Microsoft 365 E5 for DSPM for AI?

The DSPM pages refer to the Microsoft Purview service description for licensing [2]. Copilot coverage needs Microsoft 365 Copilot licenses, and third-party AI apps need pay-as-you-go billing [2][7]. Many of the underlying controls (endpoint DLP, insider risk, auto-labeling) need E5-level licenses, as unit 1 explains.

### How do I see what users type into Copilot?

With auditing on, prompts and responses for Microsoft 365 Copilot appear as **AI interaction** events in the **AI activities** tab of activity explorer, and as `CopilotInteraction` audit records [2][8]. Access depends on your Purview role.

### Can Purview block users from pasting data into ChatGPT?

Yes, with endpoint DLP on onboarded devices or the Edge integration. The one-click policy **Block sensitive info from AI apps in Edge** blocks prompts that contain common sensitive information types [4][5].

### How long are Copilot audit logs kept?

180 days by default. Use audit log retention policies to keep them up to one year, or ten years with the add-on license [9].

### Does deleting a Copilot chat delete it for compliance?

No. What users see in Copilot does not reflect what is retained. Retention policies and holds decide, and permanent deletion runs through the SubstrateHolds folder over several days [10].

## Conclusion and next steps

DSPM for AI is no longer a separate dashboard. It is the AI view of Purview's current Data Security Posture Management: AI observability to see apps and agents, objectives to measure progress, one-click policies to start protection, and audit, retention and eDiscovery to prove what happened. The value comes from turning it on in the right order and checking what each click really creates.

Next steps:

1. Open **Solutions > DSPM** and complete the audit setup task.
2. Create an audit log retention policy for Copilot interactions if 180 days is not enough.
3. Turn on detection policies first; review AI observability and activity explorer for two weeks.
4. Decide on Adaptive Protection before turning on policies that use it.
5. Create a retention policy for the AI locations you need and test eDiscovery with **Copilot activity**.
6. Put a monthly DSPM review on the calendar so processing never pauses.

Continue with [unit 19 on data quality and AI regulation](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-quality-compliance/), which looks at whether the data Copilot uses is correct and what the EU AI Act asks of you. To see how posture findings feed an AI governance agent, read [unit 20](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-grc-agent-purview/). For the permissions side, revisit [unit 16 on Copilot and broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/). All units are on the [course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

**Glossary on m365.fm:** [DSPM for AI](https://www.m365.fm/entity/dspm-for-ai/) · [Insider Risk Management](https://www.m365.fm/entity/insider-risk-management/) · [Adaptive Protection](https://www.m365.fm/entity/adaptive-protection/) · [Endpoint DLP](https://www.m365.fm/entity/endpoint-dlp/) · [Communication compliance](https://www.m365.fm/entity/communication-compliance/) · [Microsoft Purview Audit](https://www.m365.fm/entity/microsoft-purview-audit/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026. (S) = opened in this session. Dates are the "ms.date" of the page. Because learn.microsoft.com hit a fetch limit, Purview pages were read from their Learn source files in the third-party mirror github.com/merill/purview-docs-mirror (labelled "via mirror"); the canonical Learn URL is given.

1. Learn about Microsoft Purview Data Security Posture Management (DSPM) (May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about (S, via mirror)
2. Considerations for deploying Microsoft Purview Data Security Posture Management (May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-security-posture-management-considerations (S, via mirror)
3. Setup tasks for Microsoft Purview Data Security Posture Management (May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-security-posture-management-setup (S, via mirror)
4. Considerations for deploying DSPM for AI (classic): one-click policies (May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/dspm-for-ai-considerations (S, via mirror)
5. Microsoft Purview data security and compliance protections for Microsoft 365 Copilot and other generative AI apps (May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-microsoft-purview (S, via mirror)
6. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Copilot Chat (May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S, via mirror)
7. Use Microsoft Purview to manage data security and compliance for other AI apps (May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-other-apps (S, via mirror)
8. Audit logs for Copilot and AI applications (August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-copilot (S, via mirror)
9. Learn about auditing solutions in Microsoft Purview (May 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-solutions-overview (S, via mirror)
10. Learn about retention for Copilot and AI apps (September 23, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/retention-policies-copilot (S, via mirror)
11. Search for and delete Copilot data in eDiscovery (June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/edisc-search-copilot-data (S, via mirror)
12. Prevent oversharing with data risk assessments from Data Security Posture Management (May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-security-posture-management-oversharing (S, via mirror)
13. What's new in Microsoft Purview (October 16, 2026; DSPM general availability under May 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/whats-new (S, via mirror)
14. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
15. Data quality overview, Microsoft Purview Unified Catalog, with retirement notice (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-quality-overview (S, opened on learn.microsoft.com in Round A of unit 19)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 18 "Data security for AI". Videos: _cl6pY5QCrY (Copilot security risks, three failure patterns, label-first Purview strategy) and Zu_qSFKNseY (Purview for Copilot: labels, audit and eDiscovery, insider risk, rollout order). Neither video mentions DSPM; the article says so and keeps their strategy. No factual errors found in the videos; their generic advice to check audit retention is made concrete.
- Boundaries: Copilot DLP rule details are unit 5; oversharing remediation is unit 13; memory is unit 17; EU AI Act is unit 19. Only linked.
- The worked example is illustrative and marked as such. The figure of 37 pastes is invented for the example.
- Volatile: DSPM page layout and names [1], one-click policy list [4], pay-as-you-go scope [7][8], preview status of partner sources and posture agent [13], retention locations [10]. Recheck quarterly.
- Licensing: no DSPM plan is named on the DSPM pages or the service description [14] (checked in Round A); the DSPM for AI considerations page names only Copilot licenses, enterprise data governance for Fabric and Security Copilot, and pay-as-you-go for other AI apps.

## Review log

### Round 1: draft 2026-12-04

- Sources [1] to [13] read today from Learn source files via the purview-docs-mirror (learn.microsoft.com fetch limit reached); canonical URLs given.
- Internal links: course page (2x), unit 17 (previous, 2x), unit 19 (next, 2x), units 1, 3, 5, 6, 8, 10, 13, 16, 20; entities dspm-for-ai, insider-risk-management, adaptive-protection, endpoint-dlp, communication-compliance, microsoft-purview-audit, mirko-peters (all in data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4581. Meta title 52, description 155 characters. FAQ 6.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened on learn.microsoft.com (not the mirror): [1] (ms.date May 1, 2026, footer May 26, 2026; page names, objective name, "Most new features will be added to this version only", "allow a day or so" and the agent-actions quote confirmed; the page itself carries no preview label for the posture agent, [13] does) and [8] (`CopilotInteraction` covers Microsoft 365 Copilot, Cowork and Security Copilot; `ConnectedAIAppInteraction`; `AIAppInteraction` pay-as-you-go, 180 days; `AISystemPlugin.Id` = `BingWebSearch`). Also opened the classic DSPM for AI considerations page: licensing as stated in [2].
- Licensing: opened the Purview service description [14]; it names no DSPM plan and links to the DSPM for AI considerations. Limits bullet reworded, source added. Audit (Standard) for Copilot interactions is included in E3/Business plans per [14], consistent with [8].
- Remaining sources [2]-[7], [9]-[13] stay mirror reads with canonical URLs; no conflicts found.
- Open for Round B: [2] still requires the "enterprise version of Purview data governance" for Copilot in Fabric and Security Copilot, while the data quality page (unit 19) says new Purview data governance accounts can no longer be created and existing ones stay in maintenance mode through November 12, 2027. Consider a one-line caveat if word budget allows.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered before the first H2; SEO table, FAQ (6), course page (2x), prev/next links (units 17 and 19) checked.
- Round A open point closed: the limits bullet for Copilot in Fabric and Security Copilot now warns that the required enterprise Purview data governance is retiring (no new accounts, maintenance mode through November 12, 2027, move to Fabric) with new source [15] (the same data quality page cited in unit 19, opened on learn.microsoft.com in that unit's Round A).
- To stay under 4,600 words, removed three filler or duplicate lines (audit retention teaser, naming intro, preview line repeated from key takeaways and limits). Word count 4581.
