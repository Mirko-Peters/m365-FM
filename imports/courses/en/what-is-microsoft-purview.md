# SEO metadata

| Field | Value |
|---|---|
| Meta title | What Is Microsoft Purview? Solutions, Licensing, Posture (56 characters) |
| Meta description | What Microsoft Purview protects, how its solutions fit together, which licenses you need and how Compliance Manager and DSPM measure your posture. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/what-is-microsoft-purview/` |
| Main keyword | what is Microsoft Purview |
| Search intent | Informational with a practical follow-up: "What is Microsoft Purview, which parts do I actually need, and how do I see where we stand?" Audience: security, compliance and data protection practitioners who are new to Purview or inherit a tenant |
| Secondary keywords | Microsoft Purview solutions, Purview data security, Purview data governance, Purview data compliance, Microsoft Purview portal, Purview licensing, Purview role groups, Compliance Manager posture, Data Security Posture Management, DSPM for AI |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,562 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "what is Microsoft Purview" and "what is Microsoft Purview 2026 guide". Page one is Microsoft Learn ("Learn about Microsoft Purview", the "What's new" page), the microsoft.com product page and vendor explainers such as Atlan's "What is Microsoft Purview".

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Learn about Microsoft Purview" (May 15, 2026) | official solution list in three areas, shared capabilities, AI scope | no licensing, no roles, no order of work, no way to measure where you stand |
| microsoft.com Purview product page | positioning and customer stories | marketing level, no admin paths |
| Vendor explainers (for example Atlan) | data catalog and governance angle | weak on Microsoft 365 data security, written from a competitor's view |

**Gaps this article fills:** Nobody connects "what Purview is" with "what you can switch on with your license" and "how you measure progress". This article maps every Purview solution to the problem it solves, explains the portal and role model, gives a license reality check as of December 2026, and shows how Compliance Manager and Data Security Posture Management (DSPM) give you two different views of your posture. It ends with a 90-day starting plan. Classification, labels, DLP, insider risk, retention, records and eDiscovery each have their own unit in this course and are only introduced here.

---

# What Is Microsoft Purview? A Practitioner's Map of Solutions, Licenses and Posture

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Purview is Microsoft's family of solutions to govern, protect and manage data. Microsoft describes it as "a comprehensive set of solutions that helps your organization govern, protect, and manage data in the era of AI, wherever your data lives" [1]. The solutions fall into three areas, data security, data governance and data compliance, and they share classifiers, sensitivity labels, connectors and explorers [1]. You run all of them from one portal at purview.microsoft.com, and you measure where you stand with Compliance Manager (controls and regulations) and DSPM (data risk) [2][5][6].

> **Key takeaways**
> - Purview is not one product. It is about 15 solutions in three areas plus shared capabilities. Microsoft lists them on its overview page [1].
> - The shared capabilities matter most: classifiers and sensitivity labels feed DLP, insider risk, retention and Copilot protection at the same time [1][7].
> - The old compliance portal is retired. Everything lives in the Microsoft Purview portal, and what you see depends on your role and your license [2].
> - Licensing decides more than design. Manual labels and basic DLP come with E3 and Business Premium; auto-labeling, endpoint DLP, insider risk and Teams DLP need E5-level licenses, as of December 2026 [4].
> - Compliance Manager measures progress against regulations with a score. Microsoft itself says the score is not a guarantee of compliance [5][8].
> - DSPM measures data risk across apps and AI agents. The new version is generally available since May 2026 [10]. Use it next to Compliance Manager, not instead of it [6].

> **About this unit:** This is unit 1 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit gives you the map: what Purview protects, how the pieces fit and how you measure your posture. The next unit covers [data classification that works](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-classification/).

## Why Purview exists: protect the data, not only the walls

Firewalls, Conditional Access and device management protect the paths to your data, not the data. Once a file is downloaded, attached, copied to USB or pasted into an AI app, it is on its own. Purview's answer is to put the protection on the data: a label that travels with the file, a policy that checks content before it leaves, a retention rule that keeps or deletes it, and an audit trail that proves what happened.

Microsoft names four problems Purview is built for: "the fragmentation of data across organizations, the lack of visibility that hampers data protection and governance, the rapid acceleration of AI transformation, and the blurring of traditional IT management roles" [1]. The last point matters most in practice: security, compliance, records, legal and data teams each own a piece. Purview gives them one platform, but it does not decide who owns what.

The first video in this unit, "What is Microsoft Purview? The Ultimate Guide to Data Security", explains this with three pillars: governance (know what you have), security (protect it) and compliance (prove it). That model matches Microsoft's current structure. Microsoft's own names are **data security**, **data governance** and **data compliance** [1]. In the video, data loss prevention is shown blocking a spreadsheet with social security numbers sent to a personal Gmail account. That is realistic, but mail and files are only part of DLP today; DLP for Copilot, Fabric and Power Platform comes later in this course.

## The Purview solution map

Microsoft groups the solutions as follows on its overview page, last updated May 15, 2026 [1]. The third column is our short version of the problem each solution solves.

| Area | Solution | Problem it solves |
|---|---|---|
| Data security | Information Protection | Classify and label content, encrypt and mark what is sensitive |
| Data security | Data Loss Prevention | Stop sensitive content from leaving through mail, sharing, endpoints, browsers or AI |
| Data security | Insider Risk Management | Detect risky user behavior such as data theft before resignation |
| Data security | Information Barriers | Keep groups that must not talk to each other apart (for example, research and sales in regulated firms) |
| Data security | Privileged Access Management | Require approval for privileged admin tasks |
| Data security | Data Security Investigations | Investigate data security incidents and their content |
| Data security | Data Security Posture Management (DSPM) | See data risk across apps and AI agents in one place |
| Data governance | Data Map | Scan and catalog data sources and their metadata |
| Data governance | Unified Catalog | Let business users find and trust curated data products |
| Data compliance | Audit | Record who did what, when, for investigations and evidence |
| Data compliance | Communication Compliance | Detect inappropriate or regulated messages |
| Data compliance | Compliance Manager | Track controls for regulations and standards with a score |
| Data compliance | Data Lifecycle Management | Keep or delete content with retention policies and labels |
| Data compliance | eDiscovery | Find, hold, review and export content for legal matters |
| Data compliance | Records Management | Declare records, run disposition review, prove deletion |

Then there are the **shared capabilities**, which Microsoft lists separately: classifiers, connectors, data explorer and activity explorer, and sensitivity labels [1]. These are the parts that make Purview more than a bundle. One sensitive information type, such as a credit card number, can drive a DLP rule, an auto-labeling policy, a retention label and an insider risk indicator. Microsoft's classifier page names the classification types that all these solutions draw on: sensitive information types, named entities, exact data match, trainable classifiers, credentials, document fingerprinting and optical character recognition [7].

### What this means for planning

Read the table as a dependency chart, not a shopping list:

1. **Classification comes first.** DLP, auto-labeling, retention and insider risk all ask "is this item sensitive?" Noisy classifiers make every downstream solution noisy. See [unit 2](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-classification/).
2. **Labels are the contract.** A sensitivity label tells every other system what the item is. Label design is [unit 3](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/).
3. **Enforcement comes after visibility.** DLP and insider risk are only as good as the classification and labels underneath. Run them in simulation first.
4. **Compliance solutions prove the work.** Audit, retention, records and eDiscovery give you evidence when a regulator, auditor or court asks.

### Microsoft 365 data and the rest of the estate

Most practitioners meet Purview through Microsoft 365: mail, SharePoint, OneDrive and Teams. But the data governance side (Data Map and Unified Catalog) is built for databases, data lakes and other clouds as well. Microsoft's phrase is "wherever your data lives" [1], and Compliance Manager describes itself as working "across your multicloud environment" [5]. Often two teams use two halves of Purview. Decide early whether one governance board covers both, or the same customer table ends up "Confidential" in SharePoint and unclassified in the data lake.

## Purview and AI: where Copilot fits

AI is now the main reason organizations look at Purview again. Microsoft says Purview protections for generative AI apply "whether it's" Copilot experiences and agents, enterprise AI apps that you build, or other AI apps you use [1]. The point is simple. Copilot and agents work with the same permissions as the user. If a file is overshared, Copilot will find it. If a file has a label that blocks AI processing, a DLP policy can keep it out of answers.

The parts of Purview you will meet most for AI are:

| Need | Purview capability | Covered in |
|---|---|---|
| See which AI apps and agents people use and what data goes in | DSPM (AI observability), activity explorer | [Unit 18, data security for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/) |
| Keep sensitive files and prompts away from Copilot | DLP with the Microsoft 365 Copilot location | [Unit 5, DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/) |
| Find overshared content before Copilot surfaces it | Data risk assessments, SharePoint controls | [Unit 13, oversharing controls](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/) |
| Prove what was asked and answered | Audit, eDiscovery, retention for Copilot interactions | Units 8 to 10 |

The video's AI section is right on the main point: Purview does not create new permissions for Copilot, it works with the ones you have.

## The Microsoft Purview portal

All Purview solutions live in the [Microsoft Purview portal](https://purview.microsoft.com). Microsoft calls the old compliance portal "the retired Microsoft Purview compliance portal" and says its features "are relocated or retired in the Microsoft Purview portal" [2]. If your runbooks still point to compliance.microsoft.com or to the classic governance portal, update them.

What you need to know about the portal [2]:

- **Home page.** "The home page is your starting point for accessing all Microsoft Purview solutions, portal-wide settings, summary information about your data, and more."
- **Solution cards.** Cards on the home page open the solutions you have access to. You cannot customize which cards appear.
- **View all solutions.** Lists every solution you can use, grouped into Core, Risk & Compliance, Data Governance and Data Security.
- **Settings.** Portal-wide settings sit in the left navigation or the top command bar; solution settings open from inside each solution.
- **You only see what you are allowed to see.** "Depending on your permissions and your Microsoft Purview subscription, you see different solutions, home page cards, and features in the portal." If you lack permissions or a supported subscription, the cards are simply missing.

So when a colleague says "I don't have insider risk management in my portal", check role groups and licenses before you open a support case.

### Roles and role groups

Purview uses Microsoft Entra roles for broad admin access and Purview role groups for least privilege access to one solution or task. How this works in practice [3]:

- "The Microsoft Purview portal uses the role-based access control (RBAC) permissions model." A role grants a set of tasks, for example the Case Management role for eDiscovery cases. A role group bundles roles for a job.
- Entra roles map to Purview role groups. Compliance Administrator maps to the Compliance Administrator role group, Security Administrator to Security Administrator, and Global Administrator to Organization Management, Purview Administrators and two data catalog role groups.
- You assign role groups in the portal under **Settings > Roles and scopes > Role groups**, select the group, **Edit**, then choose users or groups. You can set an expiration for temporary access or assign administrative units.
- Scoping has a trap: "If you assign both an Entra role and a scoped Microsoft Purview role group assignment to a user or group ... the Entra role takes precedence at runtime." The user's permissions are then unscoped.
- Microsoft's guidance is clear: "Microsoft recommends that you use roles with the fewest permissions."

Three practical rules follow from this:

1. **Do not run Purview with Global Administrator.** Give each team the role group for its task [3]. Content access is also separate: in data explorer, admin roles such as Compliance Administrator open the page, but listing items and reading their content need the Data Explorer List viewer and Content viewer roles [9].
2. **Plan for just-in-time access.** If you use Microsoft Entra Privileged Identity Management, "it can take up to two hours after activation for eligible administrators to have effective permissions applied" [2]. Do not activate a role five minutes before an incident call.
3. **Separate who configures from who looks at content.** The people who build a DLP policy rarely need to read the HR files it matched. Give investigators and reviewers their own role groups.

## Licensing: what your plan actually includes

Licensing decides more about your Purview design than any architecture diagram. The table below summarizes the Microsoft Purview service description as opened on December 4, 2026 [4]. It is a simplified view for planning, not a licensing statement. Always check the service description and your agreement.

| Capability | Business Premium | Microsoft 365 E3 | Microsoft 365 E5 or Purview Suite |
|---|---|---|---|
| Compliance Manager with the data protection baseline | Yes | Yes | Yes |
| Manual sensitivity labels | Yes | Yes | Yes |
| Auto-labeling (client side and service side) | No | No | Yes |
| DLP for Exchange, SharePoint, OneDrive | Yes | Yes | Yes |
| DLP for Teams chat | No | No | Yes |
| Endpoint DLP | No | No | Yes |
| Insider Risk Management | No | No | Yes |
| Retention policies | Yes | Yes | Yes |
| Trainable classifiers to auto-apply retention labels | No | No | Yes |
| Audit (Standard) | Yes | Yes | Yes |
| Audit (Premium) | Add-on only | No | Yes |
| Data explorer (content explorer) and activity explorer | No | No (data is aggregated) | Yes |
| eDiscovery (Standard) | Not listed | Yes | Yes |
| eDiscovery (Premium) | No | No | Yes |

Notes on the table, all from the service description as of December 2026 [4]:

- Business Premium tenants can add **Microsoft Purview Suite for Business Premium** or **Microsoft Defender + Purview Suite for Business Premium**. These add-ons require a Business Premium base license and are capped at 300 seats.
- Microsoft lists **Microsoft 365 E5 Information Protection and Governance** and **Microsoft 365 E5 Insider Risk Management** as separate add-ons for parts of the E5 feature set.
- **Office 365 E5** is not the same as Microsoft 365 E5 for Purview. For example, it is not listed for trainable classifiers in retention or for Teams DLP.
- Audit (Premium) keeps logs for up to one year by default for licensed users. Ten-year retention needs an additional add-on license.
- Insider risk forensic evidence is a separate capacity add-on.

One trap comes up again and again: licensing is per user, not per tenant. A feature that works technically for everybody is not licensed for everybody. Scope E5 features to licensed users.

## How Purview measures your posture

"Posture" means two different things, and Purview has a tool for each.

| Question | Tool | What it measures | Output |
|---|---|---|---|
| "Are we doing what the regulation requires?" | Compliance Manager | Progress on controls from regulations and standards | Compliance score, assessment scores, improvement actions with evidence |
| "Where is our sensitive data at risk right now?" | DSPM | Sensitive data, risky activity and AI usage across sources | Posture objectives, recommendations, data risk assessments |

Most organizations need both. A tenant can score well in Compliance Manager while DSPM shows thousands of overshared salary files, and a technically clean tenant with no documented controls can still fail an audit.

### Compliance Manager: control posture

Microsoft describes Compliance Manager as a solution that "helps you automatically assess and manage compliance across your multicloud environment" [5]. It works with these elements [5]:

- **Controls.** "A control is a requirement of a regulation, standard, or policy." Controls are Microsoft managed, yours (customer managed) or shared.
- **Assessments.** "An assessment is grouping of controls from a specific regulation, standard, or policy."
- **Regulation templates.** "Compliance Manager provides over 360 regulatory templates", and you can build custom ones.
- **Improvement actions.** Recommended guidance per control that "can be assigned to users in your organization to perform implementation and testing work."
- **Compliance score.** Points for completed improvement actions, combined into one score. "Each action has a different impact on your score depending on the potential risks involved."

Your first score comes from the **Microsoft 365 data protection baseline**, "a set of controls that includes key regulations and standards for data protection and general data governance" [5]. The score is "a risk-based compliance score to help you understand your compliance posture by measuring your progress in completing improvement actions" [5].

Three details on the scoring page matter for a security team [8]:

- **Prevention weighs most.** A preventative mandatory action is worth 27 points, a detective mandatory action 3 and a detective discretionary action 1. The score rewards controls that stop incidents more than controls that report them. That fits a Purview program that starts with labels and DLP, but it also means monitoring work such as audit review barely moves the number.
- **The score follows your tenant.** "Upon your first visit, Compliance Manager is already collecting signals from your Microsoft 365 solutions." When you configure a Purview feature that an action checks, "you'll typically see the control status updated the next day."
- **It is not a verdict.** "Recommendations from Compliance Manager should not be interpreted as a guarantee of compliance. It is up to you to evaluate and validate the effectiveness of customer controls per your regulatory environment."

The second video in this unit, "Microsoft Purview Compliance Manager: The Ultimate Beginner's Guide", walks through assessments, improvement actions and the shared responsibility model. It matches the documentation. Its statement that premium template licenses are "usually valid for about a year" matches Microsoft: the license is active for one year once you create an assessment, and it "renews automatically unless you cancel" [11]. Setup of Compliance Manager roles, assessment groups and evidence is covered in the [M365 Administration Professional unit on Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/), so this article only looks at how a security team should use the score.

**How to use the score without fooling yourself:**

1. **Treat it as a backlog, not a grade.** Each open improvement action points to a Purview feature to configure or a process to document. Tag it with the team that owns it.
2. **Separate Microsoft and customer controls.** For Microsoft managed actions you see "implementation details and audit results" [5]. Your progress comes from your own actions.
3. **Report change, not the number.** A jump from 62 to 71 percent means nothing unless you can name the closed actions and their evidence.

### DSPM: data risk posture

Microsoft describes Data Security Posture Management as a solution that "helps organizations discover, protect, and investigate sensitive data risks across their digital estate", with "unified visibility and control for both traditional applications and AI apps and agents" across Microsoft 365, Azure, Fabric and integrated third-party SaaS platforms [6]. It pulls together insights from DLP, Insider Risk Management, sensitivity labels and Data Security Investigations [6].

What you find in DSPM, as of December 2026 [6]:

| Area | What it shows |
|---|---|
| Posture | Key posture metrics, top objectives by risk and a 30-day trend |
| Objectives | Goals such as "Prevent oversharing of sensitive data" and "Prevent exfiltration to risky locations", each "with a remediation plan that includes one-click policies and recommended actions" |
| Recommendations | Prioritized actions inside each objective, for example applying labels, configuring DLP or investigating alerts |
| AI observability | "An inventory of all AI apps and agents" with activity in the last 30 days, how many are high risk and how many had sensitive interactions |
| Asset explorer | Unlabeled or classified data by workload; for Microsoft locations "Microsoft 365 only" for now |
| Data risk assessments | Default or custom assessments that find and fix oversharing |

**Naming changed in 2026.** The current product is simply called DSPM. The earlier versions are now **DSPM (classic)** and **DSPM for AI (classic)**, and Microsoft says "most new features will be added to this version only" [6]. Microsoft announced general availability of the new DSPM in May 2026; partner solutions for non-Microsoft data sources and the Data Security Posture Agent remain in preview [10]. The Purview overview page still says "now in preview" [1], which is outdated.

**Setup and access.** You need an account with appropriate permissions, "such as an account that's a member of the Entra Compliance Administrator role, or the Microsoft Purview Compliance Administrator role group" [6]. After the first setup tasks, "allow a day or so" before tenant data appears [6]. DSPM agents can also act on risks, "such as removing public sharing links, applying DLP policies, or revoking permissions"; you "review, approve, or customize" these actions and they "are always audited" [6]. Decide who approves them before you turn them on.

**Together:** DSPM objectives tell you what to fix first; Compliance Manager documents that the fix satisfies a control.

## Worked example: a 90-day start for a 3,000-user company

**Situation.** A manufacturing company with 3,000 users on Microsoft 365 E3, plus 400 E5 licenses for finance, HR, legal and executives. They plan a Copilot rollout in spring. An auditor asked last year for evidence of data protection controls. Nobody owns Purview.

**Days 1 to 15: ownership and access.**

- The CISO names one Purview owner and a small working group: security, compliance, records management, HR, legal and the Microsoft 365 admin team.
- The Microsoft 365 team assigns Purview role groups instead of Global Administrator: Information Protection for the security analysts, Compliance Manager roles for the compliance team, Records Management for the records lead [3].

**Days 16 to 45: baseline and visibility.**

- Compliance Manager: the team reviews the data protection baseline and adds one assessment for the regulation the auditor tests. Every improvement action gets an owner [5].
- Audit (Standard) is confirmed on. Data explorer is opened for the first time to see which sensitive information types and labels already appear [9]. The content and activity explorer interfaces need E5-level licensing; the 400 E5 licenses cover that, and the service description notes that the underlying data aggregation also runs for E3 tenants [4].
- DSPM is opened to see the first data risk findings for SharePoint and Copilot usage [6].

**Days 46 to 75: first controls.**

- Four sensitivity labels are published to everyone (manual labeling is included in E3) [4].
- One DLP policy for credit card and bank account numbers runs in simulation mode for Exchange, SharePoint and OneDrive.
- For the 400 E5 users, a pilot auto-labeling policy runs in simulation on the finance and HR sites [4].

**Days 76 to 90: prove and plan.**

- The DLP policy moves from simulation to "block with override" for external sharing.
- The Compliance Manager assessment is exported and reviewed with the auditor's checklist. Open actions become the plan for the next quarter.
- DSPM findings decide whether more E5 licenses are worth it for the Copilot rollout.

After 90 days Purview is not "done", but there is an owner, a baseline, three working controls and a fact-based licensing decision.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Starting with DLP enforcement | False positives block real work, users lose trust | Classify first, run DLP in simulation, then enforce in stages |
| Buying E5 for everyone "for Purview" | Paying for features nobody configures | Map features to users who need them; use add-ons where they fit |
| Running everything as Global Administrator | No least privilege, no audit-friendly separation | Purview role groups per solution and task |
| Treating the compliance score as compliance | False confidence before an audit | Use it as a backlog; attach evidence; test controls |
| Waiting for Copilot to plan data security | Copilot surfaces overshared content on day one | Assess oversharing and AI usage before the rollout |

## Limits to know (as of December 2026)

- DSPM is generally available, but partner data sources and the posture agent are preview [10]. Its asset explorer covers only Microsoft 365 among Microsoft locations [6].
- In data explorer, "it can take up to seven days for counts to be updated", and fourteen days for SharePoint files [9].
- Licensing names change often. The Purview Suite family appears throughout the current service description [4]; older guides that talk only about "E5 Compliance" may be out of date.

## FAQ

### What is Microsoft Purview in simple terms?

A family of Microsoft solutions that classify, protect, govern and keep your data, and help you prove it to auditors. It covers data security (labels, DLP, insider risk), data governance (Data Map, Unified Catalog) and data compliance (audit, retention, records, eDiscovery, Compliance Manager) [1].

### Is Microsoft Purview included in Microsoft 365 E3?

Parts of it. E3 includes manual sensitivity labels, DLP for Exchange, SharePoint and OneDrive, retention policies, Audit (Standard), eDiscovery (Standard) and Compliance Manager. Auto-labeling, Teams DLP, endpoint DLP, insider risk and eDiscovery (Premium) need E5-level licenses, as of December 2026 [4].

### Is Microsoft Purview only for Microsoft 365?

No. Microsoft 365 is where most data security work starts, but the data governance solutions (Data Map, Unified Catalog) cover other data sources, and DSPM covers Microsoft 365, Azure, Fabric and integrated third-party platforms such as Snowflake or Google Cloud Platform [1][6]. Some views, such as DSPM's asset explorer, still cover Microsoft 365 only for Microsoft locations [6].

### Why can't I see a Purview solution in the portal?

Because you lack the role or your organization lacks the license. Microsoft states that what you see depends on "your permissions and your Microsoft Purview subscription" [2]. With PIM, permissions can take up to two hours to apply after activation [2].

### Does a high compliance score mean we are compliant?

No. The score measures progress on improvement actions [5]. Microsoft says its recommendations "should not be interpreted as a guarantee of compliance" [8]. Auditors want evidence and tested controls.

### What is DSPM in Microsoft Purview?

Data Security Posture Management. Microsoft describes it as a way to "discover, protect, and investigate sensitive data risks across your digital estate", for traditional apps and for AI apps and agents. The former DSPM for AI is now part of it. The new version is generally available since May 2026 [6][10].

### Where should I start with Purview?

Name an owner, assign least privilege roles, review the Compliance Manager baseline, look at your data in data explorer and DSPM, then pilot labels and DLP in simulation. Classification is the foundation, so continue with unit 2.

## Conclusion and next steps

Microsoft Purview is a platform, not a switch. Its value comes from shared classifiers and labels feeding DLP, insider risk, retention and AI protection. Your license decides what you can automate; your roles decide who sees what. Compliance Manager tells you which controls are missing for a regulation. DSPM tells you where sensitive data is at risk today. Use both, and add your own metrics for adoption.

Start this week:

1. Name a Purview owner and a working group.
2. Replace Global Administrator use with Purview role groups.
3. Check your licenses against the feature table above.
4. Review the Compliance Manager baseline and assign owners to improvement actions.
5. Open data explorer and DSPM to see what you actually have.

Next, continue with [unit 2 on data classification that works](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-classification/), because every other Purview solution depends on it. Glossary entries on m365.fm: [Microsoft Purview](https://www.m365.fm/entity/purview/), [Compliance Manager](https://www.m365.fm/entity/compliance-manager/), [compliance score](https://www.m365.fm/entity/compliance-score/), [DSPM for AI](https://www.m365.fm/entity/dspm-for-ai/) and [Purview Data Map](https://www.m365.fm/entity/purview-data-map/). The full course is on the [Data Security and Compliance Professional course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page where available.

1. Learn about Microsoft Purview (last updated May 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/purview (S)
2. Learn about the Microsoft Purview portal (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/purview-portal (S)
3. Permissions in the Microsoft Purview portal (last updated July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/purview-permissions (S)
4. Microsoft Purview service description (licensing guidance; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
5. Microsoft Purview Compliance Manager (last updated December 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager (S)
6. Learn about Data Security Posture Management (last updated May 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about (S)
7. Learn about Microsoft Purview classifiers (data classification overview; last updated September 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-classification-overview (S)
8. Compliance score calculation (last updated September 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager-scoring (S)
9. Get started with data explorer (last updated January 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-classification-data-explorer (S)
10. What's new in Microsoft Purview (last updated October 16, 2026; DSPM general availability under May 2026). Microsoft Learn. https://learn.microsoft.com/purview/whats-new (S)
11. Compliance Manager regulatory templates, including premium templates (last updated September 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager-templates (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): microsoft.com Microsoft Purview product page, Atlan "What is Microsoft Purview", Microsoft Learn "What's new in Microsoft Purview".

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 1 "Microsoft Purview at a glance". Videos: nyk5gG55zYo "What is Microsoft Purview? The Ultimate Guide to Data Security" (17:13; English summary and German transcript read in parts; three-pillar model matches Microsoft's three areas; Gmail DLP example reused in prose) and V2zQpmsBuJA "Microsoft Purview Compliance Manager: The Ultimate Beginner's Guide" (14:28; already reviewed for the M365 Administration Professional unit 14 article; claim that premium template licenses "usually valid for about a year" confirmed by [11] in Round A).
- Boundaries: Compliance Manager setup (roles, groups, evidence, full scoring table) is in the M365 Administration Professional unit 14 article and is only linked; here only the security angle of the score. Classification, labels, DLP, insider risk, lifecycle, records, eDiscovery and DSPM for AI have their own units in this course.
- DSPM status: What's new [10] announces GA of the new DSPM (May 2026); overview page [1] still says "Now in preview" (outdated, noted in text). DSPM for AI is now "DSPM for AI (classic)" [6].
- Licensing table simplified from [4]; Business Premium "No" for eDiscovery (Standard) because the service description does not list it. Content/activity explorer interfaces need E5-level licensing [4].
- Our recommendation, not from a source: the dependency reading of the solution table, the three own metrics, the 90-day worked example (illustrative), the common mistakes table.
- Volatile: DSPM preview status, licensing bundles (Purview Suite family), portal layout. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English summary and German transcript of nyk5gG55zYo, the earlier review of V2zQpmsBuJA and 9 sources opened today (all Microsoft Learn). No pre-written source article existed.
- Internal links: course page (3x), units 2, 3, 5, 13, 18 (slugs from `artikel-slugs.txt`; written in parallel); M365 Administration Professional unit 14 (live); entities purview, compliance-manager, compliance-score, dspm-for-ai, purview-data-map, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,568.
- No exam codes, no em dashes, no YouTube links.
- The shared WebFetch budget ran out several times; the Compliance Manager page [5] showed no date in the fetched text.

### Round A: fact check 2026-12-04

- DSPM status resolved: What's new in Microsoft Purview [10] (new source) announces general availability of the new DSPM in May 2026, with partner data sources and the Data Security Posture Agent still in preview. Removed "preview" from the key takeaways, solution table, DSPM section, limits and FAQ; the overview page [1] is now called outdated on this point.
- Premium Compliance Manager templates: the video's "about a year" is confirmed by the templates page [11] (new source): active for one year after first use, renews automatically unless cancelled. Text changed from "could not be confirmed" to confirmed.
- Licensing table: Business Premium eDiscovery (Standard) changed from "No" to "Not listed", because the service description [4] has no Business Premium column there (rechecked today).
- Rechecked today with WebFetch: [1], [4] (explorer licensing, auto-labeling SKUs, Teams DLP, 300-seat add-on cap), [5] (now dated December 3, 2025; 360+ templates, definitions quoted correctly), [6], [10], [11]. Other sources not reopened; the shared WebFetch budget ran out.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: the short answer defines Purview, its three areas, the portal and the two posture tools before the first H2; no change needed. Keyword in H1, intro and H2s; 7 FAQs; course page linked twice; next-unit link correct (unit 1 has no previous unit).
- Fixes: meta character counts corrected (56/146); licensing table row renamed to "Data explorer (content explorer) and activity explorer" to match the rest of the article; removed a repeated "fewest permissions" sentence in the roles rules.
- Expert view: no wrong claims found. Word count (`wc -w`, H1 to end of conclusion): 4,562.
