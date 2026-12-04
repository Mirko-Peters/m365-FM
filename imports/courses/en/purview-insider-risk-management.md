# SEO metadata

| Field | Value |
|---|---|
| Meta title | Purview Insider Risk Management: Setup and Pitfalls (51 characters) |
| Meta description | Set up Microsoft Purview Insider Risk Management that people trust: charter, roles, indicators, thresholds, triage, Adaptive Protection and limits. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/purview-insider-risk-management/` |
| Main keyword | Microsoft Purview Insider Risk Management |
| Search intent | Practical: "How do I set up insider risk policies in Microsoft Purview so they find real risk without drowning analysts or losing employee trust, and why do so many insider risk programs fail?" Audience: security, compliance and data protection practitioners, HR and legal partners |
| Secondary keywords | insider risk management policies, insider risk indicators thresholds, cumulative exfiltration detection, risk score boosters, insider risk alert triage, insider risk triage agent, Adaptive Protection insider risk levels, insider risk HR connector, insider risk works council, insider risk management licensing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,063 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Microsoft Purview insider risk management setup best practices why programs fail". Page one is almost entirely Microsoft: the Learn pages "Plan for Insider Risk Management", "Get started with insider risk management", "Create and manage insider risk management policies", the overview page, two Microsoft Learn training modules and the Microsoft product page.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Plan for Insider Risk Management" (last updated August 20, 2025) | stakeholders, prerequisites per template, test with a small production group | no operating model, no works council, no guidance on employee communication or alert volume |
| learn.microsoft.com policy indicator and Adaptive Protection pages | complete settings reference | settings without a story: which to change first and why |
| Microsoft Learn training modules | structured learning path | product steps only; no failure modes |

**Gaps this article fills:** No ranking page explains why insider risk programs fail in practice and how the product settings map to those failures: trust, ownership, noisy thresholds, unread alerts and data retention. This article joins the program design (charter, roles, works council) with the tuning settings (indicators, thresholds, boosters, cumulative exfiltration), the triage model with its retention limits, and Adaptive Protection. The template list and the basic privacy table are already in the M365 Administration Professional article on eDiscovery and insider risk, which is linked and not repeated.

---

# Microsoft Purview Insider Risk Management: Policy Setup and Why Programs Fail

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Purview Insider Risk Management correlates activity signals, such as downloads, sharing, DLP alerts and AI use, scores them against policies you build from templates, and raises alerts for a human to review [1][3][6]. Most programs fail not on the tool but on trust and operations: no charter, IT owning everything, default thresholds that flood analysts, and alerts that age out unread after 120 days [6]. Set up the program first, then the policies.

> **Key takeaways**
> - "All global indicators are disabled by default." Nothing is detected until you opt in [1].
> - Thresholds can follow your own data: recommended values come from "the previous 10 days of user activity" [1].
> - Cumulative exfiltration detection compares a user's last 30 days of exfiltration with organization or peer group norms [1].
> - Alerts that stay in "Needs review" are deleted 120 days after creation [6]. An untriaged queue loses evidence.
> - Adaptive Protection turns insider risk levels into DLP, Conditional Access (preview) and retention (preview) controls. Quick setup creates its policies in test or report-only mode [2].
> - Licensing as of December 2026: Microsoft 365 E5, the Purview Suite or the Microsoft 365 E5 Insider Risk Management add-on. E3 and Business Premium are not listed [4].

> **About this unit:** This is unit 6 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers how to set up insider risk policies and avoid the usual program failures. The previous unit covers [DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/). The next unit covers [what happens when automation deletes data](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-automation-data-loss-incident/).

## What the videos cover and what to update

The first video, "Microsoft Purview Insider Risk Management: The Ultimate Guide" (about 14 minutes), is the product tour. The second, "Microsoft Purview: Why Most Insider Risk Programs Fail" (about 88 minutes), is the program view: policy templates, indicators, pseudonymization, the works council, triage, communication to staff and filtering noise. Its central claim is the thesis of this article: programs fail on trust, not on the tool.

Points from the long video that still hold, and points to update:

- **The model.** The video replaces "catch bad people" with "detect risky activity in context". A single signal means almost nothing; several signals in the right order and context deserve a human look. Microsoft's own design matches this: sequences, anomaly thresholds and boosters all add context [1].
- **Five role groups.** The video names full Insider Risk Management, Analysts, Investigators, Auditors and Admins. Microsoft's planning page suggests the broad *Insider Risk Management* role group for a small team, or separate role groups when responsibilities differ [3]. Use the separation.
- **Licensing.** The video mentions E5, an E5 compliance add-on, or a standalone add-on on top of E3. The current service description lists Microsoft 365 E5, the Purview Suite variants and the "Microsoft 365 E5/A5/F5/G5 Insider Risk Management" add-on [4]. It does not say on which base plans the add-on can be bought. Check with your licensing partner.
- **Newer features** are not in either video: the Triage Agent, the unified alerts experience (preview), and the retirement of the Data risk graph on November 24, 2026 [6].

## How the product works: five stages

The long video describes five stages. They line up with the product:

| Stage | What happens | Where you configure it |
|---|---|---|
| Signals | Events from Microsoft 365, devices, Defender, Entra ID, connectors, AI apps [1] | Settings > Policy indicators |
| Policy logic | Which signals matter, for whom, after which triggering event | Policies (from templates) |
| Risk scoring | Weight, anomaly, boosters, severity Low, Medium or High [1][6] | Thresholds and boosters |
| Alert | A prompt for human review, not proof [6] | Alerts queue, Triage Agent |
| Case | Confirmed alerts with notes and evidence [6] | Cases |

Two facts shape every design decision. First, triggering events are required: "If you add a user to an Insider Risk Management policy that doesn't have a triggering event, the policy doesn't evaluate the user as a potential risk" [1]. Second, the alert score is system-calculated and "can't be customized" [6]. You influence it through indicators, thresholds and boosters, not by editing scores.

The tool sees patterns. It cannot see intent. Bulk copying before a resignation and bulk copying by a tired project lead at midnight can look identical. That is why the human stages exist, and why the program design below matters more than any single setting.

## Why insider risk programs fail

From the long video, and from what Microsoft's planning page leaves out, seven failure patterns:

| Failure | What it looks like | Countermeasure |
|---|---|---|
| Surveillance framing | Staff hear about the program through rumors | Communicate first; a written charter |
| IT owns everything | One team configures, watches and judges | Steering group with a named sponsor; role separation [3] |
| No business data | Departing-user policy without HR dates has no trigger | HR connector before the first policy [3] |
| Default noise | Thresholds not tuned; analysts dismiss everything | Recommended thresholds, exclusions, peer groups [1] |
| Unread queue | Alerts pile up and are deleted after 120 days [6] | Staffed triage with a service level |
| Identity reveal by habit | Pseudonymization turned off for convenience | Keep it on; documented reveal rule [3][7] |
| No measurement | Nobody can say whether the program works | A few metrics reviewed monthly |

The first two are organizational. The video's point is blunt: people judge a monitoring program by how it was introduced, not by how it was configured. Secrecy is read as intent.

## Step 1: write the charter before you license anything

A steering group writes a short charter, two to three pages, that answers four questions in plain language. This structure comes from the long video and is our recommendation, not a Microsoft requirement:

1. **Purpose.** Protect sensitive data and reduce risk. Not productivity measurement, not finding unhappy staff.
2. **Scope.** Which users, which data, which signals, and what is excluded.
3. **Boundaries.** What the program will never be used for, for example performance reviews or union activity. Write these as commitments.
4. **Escalation.** When does an alert become a case? Who is informed? Who decides? Who can intervene?

Microsoft's stakeholder list is "Information technology, Compliance, Privacy, Security, Human resources, Legal" [3]. In Germany, Austria and many other European countries add the works council, plus the data protection officer, internal audit and corporate communications. Microsoft also advises that some regional requirements may "designate or restrict some stakeholders from investigations and cases" and suggests "separate (even if identical) Insider Risk Management policies that target the different regions and populations" [3]. Plan regional policies from the start; splitting one global policy later is harder.

## Step 2: prerequisites and roles

| Prerequisite | Why | Source |
|---|---|---|
| License | E5, Purview Suite or the E5 Insider Risk Management add-on as of December 2026 | [4] |
| Unified audit log on | Signals come from audit. Audit is on by default, but the video notes that some tenants turned it off | [7] |
| HR connector | Resignation and termination dates for departing users; performance or demotion status for risky users | [3] |
| DLP policies with high severity alerts | Needed by the data leaks template | [3] |
| Defender for Endpoint integration | Security policy violation templates | [3] |
| Device onboarding and browser extensions | Device and browsing indicators; the Insider risk extension (Edge) or Purview extension (Chrome) for Risky AI usage | [1][5] |
| Pay-as-you-go billing | Cloud storage, cloud service, network, Fabric and some AI indicators | [1] |

**Roles.** The planning page offers two models: put everyone in the *Insider Risk Management* role group, or assign "different compliance responsibilities to specific role groups" [3]. For any team larger than two people, choose the second. The admin decides what is watched but does not read cases. The analyst triages but cannot change rules. The investigator works escalated cases. An auditor role can read what everyone did. To confirm alerts and create a case you need the *Insider Risk Management* or *Insider Risk Management Investigators* role group [6].

Microsoft's privacy guide states the split directly: admins "can create, configure, and delete policies but can't access or investigate alerts or cases," and investigators "can't configure policies" [7]. One setting can blur it: inline alert customization lets analysts and investigators edit indicators and thresholds [7]. Decide consciously whether you allow that.

This separation is your answer when the works council asks "who can see my colleague's data?" Bring it as a diagram.

## Step 3: privacy settings to keep

The basic privacy defaults (pseudonymization on, no Global Administrator access, indicators off) are covered in the [M365 Administration Professional article on eDiscovery and insider risk](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/). Here, three decisions that build on them:

- **Keep pseudonymization on, also in testing.** Pseudonyms are on by default for analysts and investigators [7], and Microsoft advises to "keep the anonymization feature in policy settings enabled" during testing [3]. Testing with real names normalizes the habit.
- **Write the reveal rule.** Who may see the real name, after which triage step, and with whose approval. Put it in the charter.
- **Know your retention.** Alerts in "Needs review" are deleted 120 days after creation, resolved cases 120 days after resolution, user activity reports 120 days after creation [6]. If legal needs evidence longer, escalate to an eDiscovery case and hold (unit 10). The same page lists "2,000 active cases, retained indefinitely" in one row and a "Maximum number of active cases" of 100 in another [6]. Treat the case limit as unclear and check it before you plan volume.

## Step 4: indicators, thresholds and boosters

This is where noise is made or avoided.

### Choose indicators by policy, not by curiosity

"All global indicators are disabled by default; you must select one or more indicators to configure an Insider Risk Management policy" [1]. Categories include Office (SharePoint, Teams, email), device, Microsoft Entra ID risk detections, DLP alerts, Communication Compliance, generative AI apps, Defender for Endpoint (preview), cloud storage and cloud services, network, Fabric, health record access and physical access [1]. Several need pay-as-you-go billing or connectors [1].

Rule of thumb: every indicator you turn on must answer a question in the charter's scope. If you cannot name the scenario, leave it off. That is also data minimization, and it is easier to defend.

### Four ways to set thresholds

| Option | How it works | When to use |
|---|---|---|
| Default thresholds | Built-in levels per indicator | Never for long; a starting point |
| Custom thresholds | You set event counts per level, for example 10, 20 and 30 events per day | When you know your normal |
| Anomaly-based | "Activity is above user's usual activity for the day" | Indicators with very different normal levels per person |
| Recommended (real-time analytics, preview) | Uses "the previous 10 days of user activity" in your tenant | Initial tuning |

Source for the table: [1]. When you choose your own thresholds, "the defaults for the threshold settings are based on recommended threshold values (based on activity in your organization) instead of the built-in default values" [1]. Analytics insights take "24 to 48 hours" to appear [1]. For custom indicators from the Insider Risk Indicators connector (preview), "make sure to set a custom threshold (don't use the default thresholds)" [1].

### Boosters and cumulative exfiltration

Risk score boosters raise the score when context makes activity more serious [1]:

- Activity above the user's usual activity for that day.
- A previous case resolved as a policy violation.
- Membership in a priority user group.
- Detection as a potential high impact user, based on sensitive content interaction, position in the Entra hierarchy, number of direct reports and elevated built-in roles.

Cumulative exfiltration detection looks at "exfiltration activities across all exfiltration channels over the last 30 days" and flags activity that exceeds "organization or peer group norms" [1]. Peer groups come from "organization hierarchy, access to shared SharePoint resources, and job titles in Microsoft Entra ID" [1]. Two consequences: enabling it means your organization "agrees to share Microsoft Entra data with the Microsoft Purview portal" [1], which belongs in your privacy record; and peer groups are only as good as your Entra data. Wrong managers and empty job titles create wrong peers.

### Variants and exclusions

Indicator variants let you split one indicator, for example downloads from one set of sites versus all others. Limits: up to 10 variants per built-in indicator and 100 in total, and variants "don't support sequences, cumulative exfiltration, the risk score booster, or real-time analytics" [1]. Scoping runs in this order: "1. Global exclusions 2. Variant scoping exclusion/inclusion 3. Priority content" [1]. Use global exclusions for known noise, such as service accounts and backup tools.

## Step 5: start with two policies

Microsoft recommends to "test Insider Risk Management with a small group of users in a production environment," because simulating signals is often impractical [3]. A start set that most organizations can staff:

1. **Data theft by departing users,** fed by the HR connector [3]. The scenario is clear, the trigger is objective, and stakeholders accept it most easily.
2. **Data leaks,** triggered by your high severity DLP alerts [3]. It reuses DLP work you have already tuned (units 4 and 5).

Add **Risky AI usage** once Copilot is live. It detects risky usage "that includes prompt injection attacks and accessing protected materials" [8], covers prompts and responses with sensitive information in Microsoft 365 Copilot and agents, and needs the Edge or Chrome extension on devices [5]. The Risky Agents template (preview) "is applied by default for all organizations" [5]; check who reads its alerts. If you run Agent 365, agent instances can be added to policies "as you would a user", and built-in triggers such as data exfiltration are supported [8]. The full template list with prerequisites is in the M365 Administration Professional article linked above.

If you see no alerts at all, check the **Users** page first. The planning page notes that "the minimum risk threshold isn't met yet" may be the reason [3].

## Step 6: run triage as a service

An alert is a request for human judgment. Treat triage like a service desk with an owner and a time limit.

**Statuses.** Alerts are "Needs review", "Confirmed", "Dismissed" or "Resolved" [6]. If you do not triage and activity continues, "the risk severity level can increase" [6].

**Actions.** "Confirm alerts & create case", confirm into an existing case, or "Dismiss alerts". Dismissal reasons include "Activity is expected for this user" and "Alerts for this user contain too much activity" [6]. Bulk dismissal (preview) handles "up to 400 alerts" [6]. Use dismissal reasons consistently; they are your tuning data.

**Triage Agent.** It "reviews alerts and displays them on the Triage Agent dashboard" and sorts them into "Needs attention" or "Less urgent" [6]. Use it to order the queue, not to decide. A human still confirms or dismisses.

**Investigation tools.** The User activity tab shows "a historical timeline of all alerts, alert details, the current risk score for the user, and the sequence of risk events," three months by default [6]. Activity explorer adds content preview (preview) for access and transmission events [6].

A triage service level that works for many teams (our recommendation): high severity within one business day, medium within five, low reviewed weekly in bulk. Measure the share of alerts that reach 120 days unread. It should be zero.

**Escalation.** When a case needs legal evidence, open an eDiscovery case and place holds (unit 10). Insider risk retention is not built for litigation timelines [6].

## Step 7: Adaptive Protection, carefully

Adaptive Protection "uses machine learning to identify the most critical risks and proactively and dynamically apply protection controls" from DLP, Data Lifecycle Management (preview) and Conditional Access (preview) [2]. It assigns each in-scope user an insider risk level [2]:

| Level | Default meaning |
|---|---|
| Elevated | High severity alerts, at least three high severity sequence insights, or one or more confirmed high severity alerts |
| Moderate | Medium severity alerts, or at least two high severity exfiltration activities |
| Minor | Low severity alerts, or at least one high severity exfiltration activity |

What consumes the levels [2]:

- **DLP:** the condition "User's insider risk level for Adaptive Protection is". Currently Exchange, Teams and devices only.
- **Conditional Access (preview):** the condition "Insider risk".
- **Data Lifecycle Management (preview):** deleted content of Elevated users is preserved for 120 days.

**Quick setup** creates a data leaks policy, two DLP policies in test mode, an auto-apply retention label policy and a Conditional Access policy in report-only mode that blocks Elevated users, and can take "up to 72 hours" [2]. Custom setup takes "up to 36 hours" to show effect [2]. Levels last 7 days by default (5 to 30) and expire when the alert is dismissed or the case is closed [2].

Our advice: leave the generated policies in test and report-only mode for at least one full level cycle and compare who would have been blocked with what triage found. Blocking a user's sign-in on a machine-learned level is the most visible action the program can take. It should be in the charter, approved by HR and legal, before you switch it on.

## Worked example: a manufacturer with a works council

A German manufacturer with 3,000 users on Microsoft 365 E5 wants to detect data theft by engineers who leave. The company and its numbers are illustrative.

1. **Charter.** Purpose: protect design documents and customer data. Boundaries: no use for performance reviews. Escalation: case only after analyst review and HR consultation.
2. **Works council agreement.** Indicators limited to SharePoint downloads, sharing with external people, USB copy and printing [1]. Pseudonymization on; identity revealed only after a confirmed alert and a second person's approval.
3. **Prerequisites.** HR connector delivering resignation and termination dates daily [3]. Wrong dates were the first problem found: 40 contractors had no end date in HR.
4. **Policy.** Data theft by departing users for engineering, thresholds from recommended values after 10 days [1], cumulative exfiltration on after the Entra job titles were cleaned [1].
5. **Triage.** Two analysts, one investigator. High severity within one business day. In month one: 31 alerts, 24 dismissed as expected (handover copies to the successor's OneDrive), 6 confirmed, 1 escalated to eDiscovery.
6. **Tuning.** The handover pattern became a global exclusion for one HR-approved handover site.

What made it work was step 3 and step 6, not the policy itself.

## Worked example: a noisy start after a migration

A services company switched on Data leaks and every Office indicator at once, with default thresholds, during a mailbox and file migration. Migration accounts and bulk moves looked like exfiltration. The long video names exactly this: an untidy tenant produces untidy signals. In two weeks the queue held 900 alerts; analysts dismissed them in bulk without reasons.

The fix: global exclusions for migration and service accounts [1], recommended thresholds after the migration ended [1], indicators reduced to the charter scope, and dismissal reasons made mandatory in the triage procedure. The lesson: do not start insider risk during a large migration, or exclude the migration explicitly.

## Common mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Turning on all indicators | Noise and a weak privacy position | Only charter-scoped indicators [1] |
| Policy without triggering event | Users are not evaluated [1] | HR connector or DLP trigger first [3] |
| Default thresholds forever | Alert floods | Recommended or anomaly thresholds [1] |
| No triage owner | Alerts deleted after 120 days [6] | Service level and backlog metric |
| Using insider risk as evidence store | Data deleted on schedule [6] | Escalate to eDiscovery holds |
| Enforcing Adaptive Protection blocks on day one | Visible lockouts, loss of trust | Test and report-only first [2] |
| Ignoring Entra data quality | Wrong peer groups [1] | Clean managers and job titles |

## Limits and licensing (as of December 2026)

- **Licensing:** Microsoft 365 E5, A5 and G5; Microsoft Purview Suite variants; Defender plus Purview Suite FLW; Microsoft 365 E5/A5/F5/G5 Insider Risk Management add-on. E3, Office 365 E5 and Business Premium are not listed [4].
- **Forensic evidence:** "an opt-in, capacity add-on," 100 GB per month units [4].
- **Pay-as-you-go:** needed for several indicator categories [1].
- **Retention:** 120 days for unreviewed alerts, resolved cases and activity reports [6].
- **Variants:** 10 per indicator, 100 in total [1].
- **Bulk dismissal (preview):** up to 400 alerts [6].
- **Retirements:** Data risk graph retired November 24, 2026; classic alerts give way to the unified experience [6].
- **Regional availability:** Insider Risk Management depends on regions supported by its Azure service dependencies [2].

## FAQ

### How do I set up insider risk management in Microsoft Purview?

Agree a charter and roles, turn on audit, connect HR data, select only the indicators you need, then create one or two policies from templates for a small pilot group [1][3]. Keep pseudonymization on during testing [3].

### Why am I not getting any insider risk alerts?

Usually a missing triggering event or an unmet threshold. Without a triggering event a user is not evaluated [1], and the planning page says "the minimum risk threshold isn't met yet" can explain an empty queue [3].

### How long are insider risk alerts kept?

Alerts in "Needs review" are deleted 120 days after creation; resolved cases 120 days after resolution [6]. Use eDiscovery for longer preservation.

### Is insider risk management included in Microsoft 365 E3?

No. As of December 2026 it is listed for E5, the Purview Suite and the E5 Insider Risk Management add-on [4].

### What is Adaptive Protection in insider risk management?

A feature that assigns users Elevated, Moderate or Minor insider risk levels and lets DLP, Conditional Access (preview) and Data Lifecycle Management (preview) apply stricter controls to them automatically [2].

### Do we need the works council before using insider risk management?

Microsoft's planning page does not mention works councils [3]. In many European countries, co-determination rules for monitoring tools apply. Treat the agreement as a prerequisite and get legal advice for your country.

### Can insider risk management detect risky Copilot use?

Yes, with the Risky AI usage template and the generative AI indicators [1]. It detects risky usage including "prompt injection attacks and accessing protected materials" [8], and requires a browser extension on user devices [5].

## Conclusion and next steps

Microsoft Purview Insider Risk Management is good at one thing: reducing millions of events to a few patterns worth a careful look. Whether that becomes a trusted program depends on choices the product cannot make for you: purpose, scope, who sees what, and who answers alerts within 120 days [6].

Your next steps:

1. Write the two to three page charter with HR, legal, privacy and, where it exists, the works council.
2. Check licensing, audit, the HR connector and Entra data quality [3][4].
3. Select only charter-scoped indicators and use recommended thresholds [1].
4. Pilot data theft by departing users and data leaks with pseudonymization on [3].
5. Staff triage with a service level and track alerts that age out [6].
6. Run Adaptive Protection in test mode before any block [2].

The next unit, [when automation deletes data](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-automation-data-loss-incident/), looks at the opposite case: damage without intent. For legal preservation of insider risk findings, see [unit 10 on eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/). For the AI side, [unit 18 on data security for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/) shows how Purview brings DLP and insider risk signals together. An audit-style walk through the departing users policy is on the m365.fm blog: [auditing insider risk policies for departing user data theft](https://www.m365.fm/community/u/mirko-p/blog/audit-insider-risk-policies-departing-user-data-theft/). All units are on the [course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365 governance, security and Copilot adoption.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the page.

1. Insider Risk Management policy indicators (last updated June 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/insider-risk-management-settings-policy-indicators (S)
2. Help dynamically mitigate risks with Adaptive Protection (last updated June 26, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/insider-risk-management-adaptive-protection (S)
3. Plan for Insider Risk Management (last updated August 20, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/insider-risk-management-plan (S)
4. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
5. Insider risk management policy templates (last updated November 21, 2025; page metadata May 5, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/insider-risk-management-policy-templates (S)
6. Investigate insider risk management activities (last updated November 3, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/insider-risk-management-activities (S)
7. Microsoft Purview Insider Risk Management and Communication Compliance privacy guide (last updated August 20, 2025). Microsoft Learn. https://learn.microsoft.com/purview/insider-risk-solution-privacy (S)
8. Use Microsoft Purview to manage data security and compliance for Agent 365 (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/Purview/ai-agent-365 (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 6 "Insider Risk Management". Videos: 9hf0Ijh8ENA "Microsoft Purview Insider Risk Management: The Ultimate Guide" (14:20; no summary or transcript in repo data; described by title only, an editor should watch it and add flags), E6B6RPmJ6Y4 "Microsoft Purview: Why Most Insider Risk Programs Fail" (1:27:48; German transcript used; licensing remark about a standalone add-on on E3 not confirmed by the service description, flagged in text).
- Boundaries: the M365 Administration Professional article `ediscovery-insider-risk-management` holds the template list, the privacy defaults table and a six-step setup. This article links it and goes deeper on program design, thresholds, boosters, triage and Adaptive Protection. eDiscovery is unit 10; DSPM is unit 18.
- Our recommendations, not Microsoft statements: the charter structure (from the video), failure table, triage service levels, both worked examples (illustrative organizations and numbers).
- Volatile, recheck: preview status of real-time analytics, Defender for Endpoint indicators, unified alerts, bulk dismissal, Adaptive Protection CA and DLM integrations; licensing rows [4]; the conflicting active case limits (100 vs 2,000) on [6].

## Review log

### Round 1: draft 2026-12-04

- Draft written from course data, the German transcript of E6B6RPmJ6Y4, and Microsoft Learn sources opened today.
- Internal links: course page (3x), unit 5 (previous), unit 7 (next, 2x), units 10 and 18; M365 Administration Professional article `ediscovery-insider-risk-management` (2x); blog `blog:mirko-p/audit-insider-risk-policies-departing-user-data-theft` (key present in `data/sidebar_related.json`); entity `mirko-peters`. Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,062.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Investigate page [6] reopened on Learn: it really contains both rows, "2,000 active cases, retained indefinitely" and "Maximum number of active cases | 100". Sentence now quotes both rows; limit stays flagged as unclear. 120-day retention, 400-alert bulk dismissal, Data risk graph retirement November 24, 2026 and Triage Agent wording confirmed. Note: the page still calls the August 31 cutover to the unified alert experience future; text keeps "unified alerts experience (preview)".
- Service description [4] (updated November 18, 2026) reopened: IRM row lists Microsoft 365 E5/A5/G5, Purview Suite/EDU/GOV/FLW, Defender + Purview Suite FLW and the Microsoft 365 E5/A5/F5/G5 Insider Risk Management add-on; no base plan for the add-on is named. The video's "standalone add-on on top of E3" stays flagged as unconfirmed.
- Adaptive Protection [2] (rechecked via the third-party mirror github.com/merill/purview-docs-mirror): quick setup also creates an auto-apply retention label policy (added). The "not available for US Government cloud" bullet was not found on the current page; replaced with the page's regional availability note.
- Word count: 4,063.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the setup intent and the failure question before the first H2; FAQ 7, course page 2x, prev unit 5 and next unit 7 links correct. Meta title 51, description 147 characters.
- Threshold heading said "three ways" for a four-row table; corrected to four.
- Expert check: the Risky AI usage extension requirement reopened on the policy templates page [5] ("must configure" the Edge or Chrome extension); claim kept.
- Word count: 4,063.
