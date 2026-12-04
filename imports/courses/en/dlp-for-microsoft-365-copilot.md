# SEO metadata

| Field | Value |
|---|---|
| Meta title | DLP for Microsoft 365 Copilot: Setup Guide 2026 (47 characters) |
| Meta description | Set up Purview DLP for Microsoft 365 Copilot: label and prompt rules, the default policy, simulation, audit evidence, agents and licensing. (139 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/` |
| Main keyword | DLP for Microsoft 365 Copilot |
| Search intent | Practical: "How do I configure Microsoft Purview data loss prevention so that Copilot cannot use or expose sensitive files, emails and prompts, what does each rule really block, and how do I prove it works?" Audience: security, compliance and data protection practitioners who own Purview DLP |
| Secondary keywords | Copilot DLP policy location, Microsoft Copilot Copilot Chat and Copilot Cowork location, block Copilot from processing sensitivity labels, DLP for Copilot prompts, default DLP policy Protect sensitive M365 Copilot interactions, DLP simulation mode Copilot, Copilot DLP web search, Copilot DLP external email, CopilotInteraction PolicyDetails, DLP for agents |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,590 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "DLP for Microsoft 365 Copilot". Page one is led by Microsoft Learn: the page on the Copilot policy location and the page on the default DLP policy for that location. Microsoft Tech Community posts follow (a public preview announcement for Word, Excel and PowerPoint, a "safeguarding sensitive data" post, and a healthcare blog "DLP for Copilot is better than ever"), then a Zero Trust workshop page from Microsoft on GitHub, a forum thread and a vendor page. The Tech Community posts were judged by title and snippet only, because the shared fetch budget ran out during this check.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Learn about the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location" (last updated November 10, 2026) | authoritative rule list, limits, roles, admin unit scoping | reference style; no rollout order, no test plan, no licensing per rule, no link to audit evidence |
| learn.microsoft.com default DLP policy page | explains the policy Microsoft created and its simulation state | does not say what to change first or how to move to enforcement safely |
| Tech Community announcement posts | show the feature at launch | date-bound; several features they describe have changed status since |

**Gaps this article fills:** No ranking page joins the four rule types, what each one really blocks, the licensing split between the label rule and the prompt rule, the default policy, a simulation-to-enforcement plan, the audit fields that prove a block, and how DLP reaches agents. This article does that with Microsoft Learn sources opened on December 4, 2026. Oversharing tools (unit 13), Copilot permission inheritance (unit 16) and DSPM (unit 18) are left to their own units.

---

# DLP for Microsoft 365 Copilot: What Each Rule Blocks and How to Roll It Out

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** DLP for Microsoft 365 Copilot is a Microsoft Purview DLP policy with its own location, **Microsoft Copilot, Copilot Chat, and Copilot Cowork** [1]. It can stop Copilot from using files and emails with chosen sensitivity labels, refuse prompts that contain sensitive information types, stop web searches for such prompts, and keep external email out of answers [1]. It does not change who can open a file. Start in simulation mode, read the alerts and the audit log, then enforce [1][2][5].

> **Key takeaways**
> - The location exists only in the **Custom** policy template, and selecting it disables every other location in that policy [1].
> - A label rule hides the content, not the file. "Identified items still appear in the citations of the response," but Copilot does not use their content [1].
> - The prompt rule is "available to all users of Microsoft Copilot and Copilot Chat." The label rule needs Microsoft 365 E5, the Purview Suite or an E5-level information protection add-on, as of December 2026 [3].
> - Microsoft already created **Default DLP policy - Protect sensitive M365 Copilot interactions** in simulation mode. Review it before you build your own [2].
> - DLP does not read files that users upload into a prompt. It checks only the typed text [1].
> - Policy changes "can take up to four hours" to reach Copilot [1]. Test with that delay in mind.

> **About this unit:** This is unit 5 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers how to stop Copilot from using or exposing sensitive content with Purview DLP. The previous unit covers [DLP for Fabric and Power Platform](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/). The next unit covers [Insider Risk Management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-insider-risk-management/).

## What the videos cover and what to update

The first video, "Is Microsoft 365 Copilot Leaking Your Data? How to Fix It", explains how Copilot can surface confidential data, how to look for leaks in the Purview audit log, how to extend DLP and sensitivity labels to AI output, and how to limit Copilot access with Entra ID groups. It ends with compliance reports for auditors. Keep two points in mind while you watch:

- The video frames leaks around Microsoft Graph application permissions that are broader than a user's rights. For Microsoft 365 Copilot itself, Microsoft states that "all Microsoft 365 Copilot prompts run in the security context of the user who initiates the prompt" [1]. Broad application permissions are a real risk for custom apps and agents that you register yourself. They are not how Microsoft 365 Copilot reaches your data. The permission side of Copilot is unit 16 of this course.
- The DLP location for Copilot has grown since the video. It now covers Copilot Chat and Cowork, has four rule types, simulation mode and administrative unit scoping in preview [1].

The second video, "Is Your Microsoft Copilot Leaking Data? Fix It Now!", is about Copilot Studio agents. It traces data from the user to connectors, the agent, conversation logs and analytics, and shows Power Platform DLP policies that classify connectors as business, non-business or blocked. That is a different control from the Purview location in this article. Connector policies for Power Platform are covered in [unit 4](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/). This article only shows where the two meet.

## What DLP for Copilot does and does not do

Copilot already respects permissions and encryption: Microsoft states that data "is never returned to the user or used by a large language model (LLM) if the user doesn't have access to that data," and that for encrypted labels "users must have the EXTRACT usage right, as well as VIEW" [4]. So why add DLP?

Because access is not the same as appropriate use. A finance analyst may open the board pack, yet you may not want Copilot to summarize it into a chat. DLP is the control that says: this user may read the file, but Copilot may not process it.

| Question | Control that answers it |
|---|---|
| Can this user open the file at all? | Permissions, sharing, Restricted Content Discovery (units 13 and 16) |
| Can Copilot return content from an encrypted file? | Sensitivity label usage rights: VIEW and EXTRACT [4] |
| Should Copilot use this labeled file, even if the user can open it? | DLP label rule in the Copilot location [1] |
| Should Copilot answer a prompt that contains a card number? | DLP prompt rule (sensitive information types) [1] |
| Should a sensitive prompt go to the web? | DLP web search rule [1] |
| Should Copilot use mail from outside the company? | DLP external email rule (preview) [1] |

Three things DLP for Copilot does not do:

1. **It does not remove access.** With the external email rule, Microsoft says "the user's access to the email isn't affected" [1]. The same logic holds for labeled files. The user can still open them directly.
2. **It does not hide that the file exists.** Citations still show identified items [1]. If file names are sensitive, fix them with permissions or Restricted Content Discovery, not DLP.
3. **It does not scan uploads.** "DLP can't scan the contents of files that you upload directly into prompts" [1]. A user who drags a spreadsheet into the chat bypasses the prompt rule. Endpoint DLP and labels on the file are the controls there.

## The four rule types in detail (as of December 2026)

All four rules live in the same location. You can put several rules in one policy, but "you can't use both content contains sensitive info types and content contains sensitivity labels conditions in the same rule" [1].

| Rule | Condition | Action | Works in | Status on Microsoft Learn |
|---|---|---|---|---|
| Labeled content | Content contains > Sensitivity labels | Prevent Copilot and Cowork from processing content | Microsoft 365 Copilot, Copilot Chat, Cowork, Copilot in Word, Excel, PowerPoint | No preview label |
| Sensitive prompts | Content contains > Sensitive information types | Prevent processing prompts | Same set | Preview, rolling out |
| Web search | Content contains > Sensitive information types | Prevent performing web searches | Copilot experiences with web grounding | No preview label |
| External email | Email is received from > External users | Prevent Copilot from processing content | Microsoft 365 Copilot and Copilot Chat; "not yet supported for Cowork" | Preview |

Source for the whole table: [1].

### Rule 1: keep labeled files and emails out

Pick the labels that should never feed an AI answer, for example "Highly Confidential" and its sublabels.

What it covers [1]:

- File items, both stored and actively open, with a supported file type.
- Emails sent on or after January 1, 2025. Older mail is not covered. Calendar invites are not covered.
- In Word, Excel and PowerPoint, when the open file carries a blocked label, "the skills in these apps are disabled." Some experiences that do not read file content or do not use a large language model are not blocked.

What users see: the item can appear in citations, but Copilot does not use its content [1]. In Word, Excel and PowerPoint the message "might not clearly state that the interaction with Copilot in those products is blocked due to an organizational policy" [1]. Tell your helpdesk, or they will open tickets about a broken Copilot.

Timing trap: "If a sensitivity label is applied mid-session, the policy will be enforced starting the next time the file is opened" [1]. A user who labels a draft "Highly Confidential" and keeps working can still use Copilot on it until the file is closed and opened again.

Label inheritance works with this rule. When Copilot in Word, PowerPoint or Outlook creates content from a labeled source, "the sensitivity label from the source file is automatically inherited, with the label's protection settings," and with several sources the label with the highest priority wins [4]. Users can override an inherited label [4]. If you allow downgrades without justification, one user action can take a file out of scope of this rule. That decision sits in your label policy (unit 3).

### Rule 2: refuse sensitive prompts

The condition is a sensitive information type in the text the user types. Only "out-of-the-box and custom SITs are currently supported" [1]. Trainable classifiers and exact data match are not listed for this rule on the page, so do not plan on them.

When it fires, users "receive a message indicating that the request can't be completed because it contains sensitive information that the organization has blocked Microsoft 365 Copilot or Cowork from using" [1]. The message carries a "Learn about access restrictions" link. By default it opens Microsoft Learn; you can point it to your own page, except in Cowork [1]. Point it to an internal page that says what to do instead, for example "use the HR case tool for employee IDs".

The rule checks the prompt only, not what Copilot returns. Use it for data that should never be typed into an AI tool: card numbers, national IDs, bank data, health identifiers.

### Rule 3: stop sensitive prompts from going to the web

Same condition, different action: prevent web searches. Copilot does not stop answering. It continues "to generate the response using allowed internal Microsoft 365 data sources" [1]. This is the right rule when the data may stay inside the tenant but must not leave it as a web query, for example customer names together with contract numbers. It is a lighter rule than Rule 2 and causes less user friction.

### Rule 4: keep external email out (preview)

This rule tells Copilot not to use mail that came from outside your accepted domains. "The policy evaluates email metadata only," the body is not inspected, and the check compares the sender domain with the tenant's accepted domains [1]. Users see "a message that some content was excluded by an organizational policy" [1].

External mail can carry hidden instructions aimed at AI assistants. The audit log has a field for this, `XPIADetected`, which flags a cross prompt injection attack detected from a resource [5]. If your security team sees such detections, this rule is a direct mitigation. It is in preview and does not cover Cowork yet [1], so treat it as a pilot.

## The default policy Microsoft already created

Before you build anything, open **Data loss prevention > Policies** in the Microsoft Purview portal. Microsoft created a policy called **Default DLP policy - Protect sensitive M365 Copilot interactions** [2]. Its state as described on Microsoft Learn [2]:

| Setting | Default |
|---|---|
| What it detects | Sensitive information types in user prompts (a long list of financial and national ID types) |
| Mode | Simulation, with policy tips in simulation |
| Effect in simulation | "it doesn't block the prompt but generates an alert and sends an email to the admin (if configured)" |
| Scope | "all tenant users and groups" |
| Admin notification | A low severity email to the admin |

Microsoft's own advice is to "at least edit the policy to turn on **Incident reports** and add your security team as recipients" [2]. Three decisions to make on this policy:

1. **Trim the SIT list.** Remove types that do not apply to your countries and industries "to reduce false positives and improve performance" [2].
2. **Decide on its future.** Keep it as your prompt rule, merge its logic into your own policy, or delete it. Two overlapping prompt policies make alert review harder.
3. **Fix the notification path.** Low severity emails to one admin mailbox are rarely read. Route alerts to the team that will act.

The page has a small inconsistency: it says the policy shows policy tips in simulation, and also that it "doesn't generate any policy tips for end users" [2]. Test in your tenant with a pilot user before you tell users what they will see.

## Build your own Copilot DLP policy, step by step

The path in the Microsoft Purview portal is **Solutions > Data loss prevention > Policies > Create policy**. Choose the **Custom** category and the **Custom policy** template, because the Copilot location is "only available in the Custom policy template" [1].

1. **Name it by intent.** For example "COP-01 Copilot - labeled content" and "COP-02 Copilot - prompts". One policy per purpose keeps alerts readable.
2. **Assign admin units, if you use them.** This is in preview [1]. Otherwise leave **Full directory**.
3. **Choose the location.** Select **Microsoft Copilot, Copilot Chat, and Copilot Cowork**. All other locations are disabled for this policy [1]. Scope it to a pilot group first. Scoping "is based on the user who submits the prompt, not the owner of a file or email" [1]. So you scope by the people who ask, not by the site that holds the data.
4. **Create the rules.** One rule per condition: labels in one rule, SITs in another [1].
5. **Set user notifications and the help link.** Point the link to your own guidance [1].
6. **Turn on alerts and incident reports.** "DLP alerts and DLP notifications are supported" for this location [1].
7. **Run in simulation.** "Policy simulation mode is available for Microsoft 365 Copilot and Cowork" [1].
8. **Wait, then test.** Updates can take up to four hours [1]. Testing ten minutes after saving gives false results.

Roles that can create these policies include the Entra AI Administrator, the Purview Data Security AI Admin, Compliance Administrator and Information Protection roles. Microsoft notes that the Data Security AI Admin role "doesn't have access to read prompts and responses of AI interactions" [1]. That is a useful split: the person who writes the rule does not need to read what users asked.

## From simulation to enforcement

Many Copilot DLP projects stall in simulation. Use a fixed review cycle.

| Week | What you do | Exit criterion |
|---|---|---|
| 1 | Pilot group of 20 to 50 users in simulation. Seed test content: one labeled file per blocked label, one email from an external address, prompts with test card numbers | Every seeded test shows up as an alert or activity |
| 2 | Review alerts daily. Mark false positives. Tune SIT confidence and instance counts | False positive share low enough that you would accept it in production |
| 3 | Enforce for the pilot. Collect helpdesk tickets and user feedback | No blocking of legitimate work you cannot explain |
| 4 and later | Widen scope in waves (department or admin unit). Keep simulation for new rules | Each wave reviewed before the next |

The weeks and thresholds are our recommendation, not a Microsoft rule. To enforce, change the state to **Turn the policy on immediately** [2].

## Proving it works: audit and alerts

Auditors and data protection officers will ask for evidence. Two sources give it.

**DLP alerts and Activity explorer.** Alerts are supported for the location [1]. Visibility follows the admin's administrative units and permissions [1], so a regional admin sees only their region.

**The unified audit log.** Copilot interactions are recorded as `CopilotInteraction` and are part of Audit (Standard), so "if your organization enables auditing, you don't need to take extra steps" [5]. The fields that matter for DLP [5]:

| Field | What it tells you |
|---|---|
| `AccessedResources` | Every file, email or document Copilot accessed for the request, with `SensitivityLabelId`, `Action` and `Status` |
| `PolicyDetails` (inside `AccessedResources`) | Used "where Copilot's access to a particular resource was blocked or restricted based on some policy", with `PolicyId` and `PolicyName` |
| `XPIADetected` | A cross prompt injection attack was detected from a resource |
| `JailbreakDetected` (inside `Messages`) | The prompt was a jailbreak attempt |
| `DLPEvaluationDeferred` and `DLPEvaluationDeferredReason` | DLP evaluation for prompt, response, grounding or web grounding was deferred, for example by "Timeout" or "Service Unavailable" |

Teams often miss the last pair. A deferred evaluation means DLP did not decide in time. If you see many, raise it with Microsoft support and record it in your risk register.

The audit search path is **Audit** in the Purview portal, filtering by operation, record type and workload. The `AppIdentity` field cannot be filtered in the portal; export the results and filter offline [5]. The first video's filter by Copilot app ID means this export step.

Retention: the audit page points to audit retention policies for keeping records longer and does not state a default period for Copilot records [5]. Longer audit retention comes with Audit (Premium), an E5-level feature. For deeper reading on Copilot audit records, see the m365.fm blog post on [SOC versus rogue Copilot: turning AI data leaks into detectable incidents](https://www.m365.fm/community/u/mirko-p/blog/soc-vs-rogue-copilot-turning-ai-data-leaks-into-detectable-incidents/).

## Where DLP meets agents

Agents built in Copilot Studio, Agent 365 agent instances and Cowork all touch data. DLP reaches them through three routes, and mixing them up is a common design error.

| Agent type | DLP route | What it controls |
|---|---|---|
| Microsoft 365 Copilot, Copilot Chat, Cowork | Purview DLP, Copilot location [1] | Labeled content, prompts, web search, external email |
| Agent 365 agent instances | Purview DLP, by "explicitly specifying agent instances in the DLP policy as you would a user, or by specifying a security group that includes agent instances" [6] | Agent-to-human and human-to-agent interactions in Teams, OneDrive, SharePoint and email [6] |
| Copilot Studio agents | Power Platform data policies on connectors (unit 4); for agents in Teams, SharePoint and Microsoft 365 Copilot with SharePoint knowledge, also the label rule above [7] | Which connectors an agent may use; labeled SharePoint content |

Two details from Microsoft Learn on Agent 365 that change your label design [6]:

- Encrypted files need VIEW and EXTRACT granted explicitly to the agent instance. A label set to "Add all users and groups in your organization" or "Add any authenticated users" "wouldn't be sufficient."
- "Newly created content from Agent 365 doesn't inherit sensitivity labels from the source items." Unlike Copilot in Word, an agent's output is not labeled automatically.

And one operational warning: "Because an agent instance is unaware of the block action, the agent owner must actively monitor a DLP policy that uses this configuration" [6]. A blocked agent may fail quietly in a workflow. Give every agent with a DLP scope a named owner who reads the alerts. Agent scoping in SharePoint is unit 14 of this course.

## Endpoint DLP: the other half of the AI picture

The Copilot location governs Microsoft's Copilot experiences. Users also paste data into other AI sites. Microsoft points to Endpoint DLP to "warn or block users from sharing sensitive information with third-party generative AI sites that are accessed via a browser" [4]. For Copilot Chat on the web, Endpoint DLP supports two more controls: "Block paste of sensitive content" and "Block files based on a specified sensitivity label" [4].

This closes the upload gap from above, at least on managed devices.

## Worked example: a bank closes three gaps

A regional bank with 2,400 users on Microsoft 365 E5 and Copilot for 600 users ran a data protection review. The bank and its numbers are illustrative.

**Finding 1: board papers in Copilot answers.** Board members and their assistants can open the board library. Copilot summaries of the latest strategy paper appeared in a Teams chat. The bank created **COP-01** with a label rule for "Highly Confidential \ Board" and "Highly Confidential \ M&A" [1]. In simulation, Activity explorer showed 140 matches in one week, all from the board assistants group. After enforcement, the assistants still open the files, Copilot no longer uses them, and citations show only the file name [1]. Because citations stay visible, the M&A project names in file titles were renamed to code names.

**Finding 2: account numbers in prompts.** Support staff pasted IBANs and card numbers into Copilot Chat to draft letters. The bank kept the default policy [2], trimmed it to the European ID and banking SITs, turned on incident reports to the security team, and enforced it after two weeks of simulation. The help link now points to the internal letter template tool.

**Finding 3: phishing mail as AI input.** The SOC found `XPIADetected` set to true on several audit records whose accessed resource was an external email [5]. The bank piloted the external email rule for the treasury team [1], accepting that it is in preview and that Cowork is not covered yet.

The bank also reviewed the board library permissions, because DLP does not remove access [1].

## Worked example: an E3 tenant without the label rule

A software company with 900 users runs Microsoft 365 E3 and Copilot for 300 users. As of December 2026, the label rule is "Not included" for E3, while the prompt rule is included [3]. The company:

1. Reviewed and enforced the default prompt policy [2].
2. Added a web search rule for customer contract numbers, defined as a custom SIT [1].
3. Used encryption in its "Highly Confidential" label with usage rights that do not grant EXTRACT to broad groups, because Copilot needs EXTRACT as well as VIEW to return content [4]. This works on E3 because it is label encryption, not DLP.
4. Moved sensitive projects to sites with tighter permissions (units 13 and 16).
5. Documented the gap in the risk register and priced the E5 information protection add-on for the 300 Copilot users.

On E3, encryption and permissions replace the label rule. That is stricter, because it also affects direct access.

## Common mistakes

| Mistake | Why it fails | Fix |
|---|---|---|
| Adding the Copilot location to an existing Exchange or SharePoint policy | The location is only in the Custom template and disables all other locations [1] | Build separate Copilot policies |
| One rule with both labels and SITs | Not allowed in one rule [1] | Two rules in one policy |
| Testing right after saving | Changes can take up to four hours [1] | Test the next half day |
| Expecting the file to disappear | Items still appear in citations [1] | Rename sensitive titles, or restrict access |
| Relying on the prompt rule for uploads | Uploaded files are not scanned [1] | Endpoint DLP, labels on the file [4] |
| Scoping by data owner | Scoping is by the user who submits the prompt [1] | Scope by user groups or admin units |
| Ignoring deferred evaluations | `DLPEvaluationDeferred` means DLP did not decide [5] | Monitor and escalate |

## Limits and licensing (as of December 2026)

**Licensing** from the Microsoft Purview service description, last updated November 18, 2026 [3]:

| Capability | Business plans, Microsoft 365 E3, Office 365 E3 | Microsoft 365 E5, Purview Suite, E5 Information Protection and Governance add-on, Office 365 E5 |
|---|---|---|
| Purview DLP to restrict Copilot from processing files and emails | Not included | Included |
| Purview DLP to safeguard prompts | Included | Included |
| Communication compliance analysis of Copilot prompts and responses | Not included | Only with Microsoft 365 E5 or Purview Suite combined with Copilot |

The service description does not mention the web search rule or the external email rule separately [3]. Check with your licensing partner before you design around them on E3.

**Limits** from the location page [1]:

- One location per policy; Custom template only.
- Labeled emails: sent on or after January 1, 2025. Calendar invites not supported.
- Prompt rule: out-of-the-box and custom SITs only; preview.
- External email rule: metadata only; preview; not for Cowork.
- Admin unit scoping: preview.
- Help link customization: not yet in Cowork.
- Policy changes: up to four hours.

## FAQ

### How do I stop Copilot from using confidential documents?

Create a Purview DLP policy with the **Custom** template, choose the **Microsoft Copilot, Copilot Chat, and Copilot Cowork** location, and add a rule with the condition "Content contains > Sensitivity labels" and the action to prevent processing [1]. The file stays accessible to the user, but Copilot does not use its content. This rule needs E5-level licensing as of December 2026 [3].

### Does DLP for Copilot work with Microsoft 365 E3?

Partly. The prompt rule is included for all Copilot and Copilot Chat users, including E3 [3]. The rule that keeps labeled files and emails out of Copilot is not included in E3 [3]. Label encryption without EXTRACT rights for broad groups is the E3 alternative [4].

### Can Copilot still see a file that DLP blocks?

Copilot can still list it in citations, but it does not access or use the content in the response [1]. If the file name itself is sensitive, change permissions or the name.

### Does DLP scan files uploaded to Copilot Chat?

No. "DLP can't scan the contents of files that you upload directly into prompts" and checks only the typed text [1]. Use Endpoint DLP to block files with certain labels in Copilot Chat on the web [4].

### Why does my Copilot DLP policy not work yet?

Most often because of timing: updates "can take up to four hours" [1]. Also check that the user who prompts is in scope, since scoping follows the prompting user [1], and that a label applied mid-session only counts after the file is reopened [1].

### How do I prove to auditors that Copilot DLP works?

Show DLP alerts and Activity explorer entries for the policy, and `CopilotInteraction` audit records whose `PolicyDetails` name your policy on blocked resources [1][5]. Add your simulation and test log as evidence of design.

## Conclusion and next steps

DLP for Microsoft 365 Copilot is narrow by design. It does not fix permissions and it does not hide files. It decides whether Copilot may process content that a user is already allowed to see, and whether a prompt may be answered or sent to the web [1]. Used that way, it is one of the most precise AI controls in Microsoft 365.

Your next steps:

1. Open the default Copilot DLP policy, trim its SIT list and route its alerts [2].
2. Check your licensing for the label rule [3].
3. Build one labeled content policy and one prompt policy in simulation for a pilot group [1].
4. Seed test content, wait four hours, and check alerts and `CopilotInteraction` records [1][5].
5. Enforce in waves and write down the exit criterion for each wave.
6. Give each agent with a DLP scope a named owner [6].

Continue with [unit 6 on Insider Risk Management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-insider-risk-management/), which picks up where DLP stops: patterns of risky behavior over time, including risky AI use. If your labels are not ready yet, go back to [unit 3 on sensitivity labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/). For the permission side of the same risk, see [unit 16 on Copilot and broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/), and for the central AI posture view, [unit 18 on data security for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/). The full course with all 20 units is on the [Data Security and Compliance Professional course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365 governance, security and Copilot adoption.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the page.

1. Learn about the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location (last updated November 10, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
2. Learn about the default data loss prevention policy for Microsoft 365 Copilot location (last updated March 24, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/dlp-microsoft365-copilot-location-default-policy (S)
3. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
4. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
5. Audit logs for Copilot and AI applications (last updated August 26, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/audit-copilot (S)
6. Use Microsoft Purview to manage data security and compliance for Agent 365 (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/Purview/ai-agent-365 (S)
7. Use Microsoft Purview to manage data security and compliance for Microsoft Copilot Studio (metadata updated June 25, 2026). Microsoft Learn (Purview), read on December 4, 2026 from the source file in the third-party mirror github.com/merill/purview-docs-mirror because the Learn fetch limit was reached. https://learn.microsoft.com/en-us/purview/ai-copilot-studio (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 5 "DLP for Microsoft 365 Copilot". Videos: jlS1kqjfI8A "Is Microsoft 365 Copilot Leaking Your Data? How to Fix It" (22:32; its Graph application permission framing does not match how Microsoft 365 Copilot reaches data, flagged in the text; "Copilot app ID" filtering maps to the export of `AppIdentity`), ovdnnVjclQw "Is Your Microsoft Copilot Leaking Data? Fix It Now!" (21:43; Copilot Studio and Power Platform DLP, which belongs to unit 4; only linked).
- Boundaries: the M365 Administration Professional article `copilot-security-permissions` has a short rule table and licensing matrix for Copilot DLP. This article goes deeper (rule behavior, default policy, rollout plan, audit fields, agents) and does not repeat its contract and identity sections. Units 3, 13, 16, 18 own labels, oversharing, permission inheritance and DSPM.
- Our recommendations, not Microsoft statements: the four-week rollout table, policy naming, both worked examples (illustrative organizations and numbers).
- Volatile, recheck: preview status of the prompt rule, external email rule and admin unit scoping [1]; licensing rows [3]; default policy description [2], whose page dates disagree (metadata March 11 and June 15, footer March 24, 2026) and which contradicts itself on policy tips.
- The Power Platform data policy page for Copilot Studio was not opened; the Copilot Studio row refers to unit 4 for connector policies and cites [7] for the label rule on SharePoint knowledge.

## Review log

### Round 1: draft 2026-12-04

- Draft written from course data, English video summaries of jlS1kqjfI8A and ovdnnVjclQw, and six Microsoft Learn sources opened today.
- Internal links: course page (3x), unit 4 (previous, 2x), unit 6 (next, 2x), units 3, 16, 18; blog `blog:mirko-p/soc-vs-rogue-copilot-turning-ai-data-leaks-into-detectable-incidents` (key present in `data/sidebar_related.json`); entity `mirko-peters`. Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,589.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Rechecked on the current page text (Learn source files via the third-party mirror github.com/merill/purview-docs-mirror, labelled as such, after the WebFetch limit was hit; service description on Learn): rule list, preview status of the prompt rule, external email rule and admin unit scoping, four-hour delay, Custom template, uploads, roles and help link [1]; licensing rows incl. Office 365 E5 and the prompt footnote [3]. All confirmed.
- Default policy page [2]: still says both "Show policy tips while in simulation mode" and "doesn't generate any policy tips for end users"; the text already flags this, kept.
- Copilot Studio row in the agent table: added that a Copilot location DLP policy with a label condition can restrict Copilot Studio agents (Teams, SharePoint, Microsoft 365 Copilot) with a SharePoint knowledge source; new source [7] (read via the mirror). The Power Platform data policy page itself was not opened.
- Trimmed two sentences to stay within the word limit. Word count: 4,593.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the search intent before the first H2; key takeaways, FAQ (6 real-search questions), course page (2x), prev unit 4 and next unit 6 links checked against the slug list. Meta title 47, description 139 characters.
- Fixed a dangling cross-reference: the audit retention sentence pointed to the licensing section, which does not cover Audit (Premium).
- Expert read: no further corrections; rule behavior, rollout and audit evidence are sound. No overlap with units 4 and 6 beyond links.
- Word count: 4,590.
