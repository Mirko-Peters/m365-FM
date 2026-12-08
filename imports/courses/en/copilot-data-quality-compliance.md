# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Data Quality and EU AI Act Compliance Guide (51 characters) |
| Meta description | Clean data for Microsoft 365 Copilot and meet the EU AI Act as a deployer: risk tiers, deadlines after the Omnibus, Article 26 duties and Purview controls. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-quality-compliance/` |
| Main keyword | Copilot EU AI Act compliance |
| Search intent | Informational and how-to: "What does the EU AI Act mean for our Microsoft 365 Copilot use, and why does the quality of our data suddenly matter for compliance?" Audience: security, compliance and data protection practitioners |
| Secondary keywords | Copilot data quality, EU AI Act deployer obligations, AI Act Article 26, Digital Omnibus AI Act deadlines, AI literacy Article 4, Copilot high-risk use case, Compliance Manager EU AI Act template, ROT data Copilot, SharePoint Advanced Management inactive sites, Purview data quality |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4595 (`wc -w`, H1 to end of conclusion incl. glossary line) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Copilot data quality EU AI Act compliance Microsoft 365" and related queries. Page one shows Microsoft Learn privacy and transparency pages for Microsoft 365 Copilot, a Tech Community post on compliant AI solutions, partner marketplace offers ("AI Act readiness track") and governance vendor blogs.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn: Data, Privacy, and Security for Microsoft 365 Copilot | authoritative statements on permissions, EU Data Boundary, model training | no word on the EU AI Act beyond a commitment sentence; nothing on deployer duties |
| Microsoft Learn: Transparency Note for Microsoft 365 Copilot | limitations, human oversight advice, consequential decisions | not mapped to the AI Act; no data hygiene steps |
| Vendor and partner blogs | checklists, readiness offers | most were written before the Digital Omnibus and still cite August 2026 for high-risk duties; fines quoted at 7% for everything |

**Gaps this article fills:** It connects the two halves of this unit. Data quality is the adoption problem (Copilot repeats outdated content) and, for some uses, a legal duty (Article 26(4) asks deployers to keep input data relevant and representative). It gives the deadlines as they stand after the Digital Omnibus on AI entered into force on July 27, 2026, shows how one Copilot tenant can hold use cases on several risk tiers, and maps each deployer duty to a Microsoft 365 or Purview control. Oversharing remediation (unit 13) and DSPM setup (unit 18) are linked, not repeated.

---

# Copilot EU AI Act Compliance: Clean Data and Deployer Duties for Microsoft 365

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** When your organization uses Microsoft 365 Copilot in the EU, Microsoft is the provider of the AI system and you are the deployer. Most everyday Copilot use is not high-risk, but you already owe AI literacy measures and, since August 2, 2026, transparency for published AI content [8][11][14]. If a team uses Copilot for hiring, decisions on terms of work or credit scoring, that use is high-risk, and Article 26 then makes you responsible for human oversight, logs and input data that is "relevant and sufficiently representative" [10][13]. Those high-risk duties apply from December 2, 2027 after the Digital Omnibus [14]. Clean, current data is therefore both your best adoption lever and part of your compliance evidence.

> **Key takeaways**
> - Copilot answers from whatever a user can view. It has no built-in sense of which document is current or correct [1][2].
> - Data cleanup is a governance task with tools: SharePoint Advanced Management finds inactive and ownerless sites, Microsoft 365 Archive takes stale sites out of Copilot's reach, and retention removes what you no longer need [3].
> - The Digital Omnibus moved stand-alone high-risk duties to December 2, 2027, but Article 50 transparency still applied from August 2, 2026 [14].
> - The risk tier belongs to the use case, not to the product. The same Copilot license can serve a minimal-risk email draft and a high-risk applicant ranking [13].
> - Fines for deployer and transparency duties go up to EUR 15 million or 3% of worldwide turnover. The 7% figure applies to prohibited practices only [12].
> - Compliance Manager has an EU Artificial Intelligence Act template, plus ISO/IEC 42001 and NIST AI RMF templates [6].

> **About this unit:** This is unit 19 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit set up [DSPM for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/) to see and protect AI use. This unit asks two harder questions: is the data Copilot uses actually right, and what does EU law expect from you as the organization that deploys it? The final unit builds an [AI GRC agent on Purview audit data](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-grc-agent-purview/).

## Why data quality became a compliance topic

The first video of this unit is about rollouts, not law. It argues that many Copilot rollouts fail before users give the tool a chance, because the data underneath is messy and outdated, and expectations are unrealistic. Its fix is simple: clean one small data set first, run a focused pilot with visible wins, and let word of mouth do the rest. It uses ADKAR and Kotter's "quick wins" to structure the change.

The compliance angle is the part the video does not spell out. Microsoft is clear about what Copilot does with your content. It "only surfaces organizational data to which individual users have at least view permissions" [2]. The Transparency Note adds that Copilot "may produce ungrounded results" and that responses "might misrepresent that content in a way that might not be completely accurate, up to date, or reliable" [1]. Nothing in either page says Copilot can tell a 2019 draft from the 2026 approved policy. If both sit in a site the user can read, both are candidates for the answer.

That has three consequences for a compliance team:

1. **Accuracy risk.** A user asks about the travel policy and gets the superseded version, with an official-looking citation.
2. **Exposure risk.** Old sites tend to carry old sharing links and broken inheritance. Stale and overshared content often overlap.
3. **Legal risk in some uses.** Where a use case is high-risk under the EU AI Act, the deployer must ensure that input data it controls "is relevant and sufficiently representative in view of the intended purpose of the high-risk AI system" [10]. Data hygiene then stops being good practice and becomes a documented duty.

The Transparency Note also tells you where to be careful. Microsoft asks customers to "avoid use or misuse of the system that could have a consequential impact on life opportunities or legal status," naming access to credit, education, employment and housing, and to "exercise caution and evaluate outcomes when using Microsoft Copilot for consequential decisions" [1]. Those are almost the same areas the AI Act lists as high-risk [13].

## What bad data looks like to Copilot

"Bad data" is too vague to fix. Break it into patterns you can find and assign.

| Pattern | What Copilot does with it | Control that finds or fixes it |
|---|---|---|
| Outdated versions next to current ones | Mixes or prefers the wrong version in an answer | Ownership and attestation policies, retention, a single published location per policy |
| Inactive sites (no activity for months) | Keeps grounding answers in content nobody maintains | Inactive site policy, then Microsoft 365 Archive [3] |
| Ownerless sites | Nobody can confirm what is current or who may see it | Site ownership policy [3] |
| Duplicates and copies in OneDrive | Repeats copies that drifted from the source | Retention for OneDrive, user guidance, labels on the source |
| Missing labels and metadata | Cannot be protected by label-based DLP; reviewers cannot see what is authoritative | Sensitivity labels and auto-labeling (units 3 and 15) |
| Overshared sensitive content | Surfaces it to people who should never have found it | Data access governance reports, Restricted Content Discovery (unit 13) [3] |
| Errors in structured data (lists, tables, lakehouses) | Reports and agents repeat wrong numbers with confidence | Data quality rules for structured sources [5] |

Oversharing, covered in [unit 13](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/), is about who can see content. Data quality is about whether the content deserves to be seen at all.

## Clean one data set first: a practical workflow

The video's "start small" advice is the right method. Pick one domain where wrong answers hurt, such as HR policies, IT procedures or contract templates. Clean it, prove the result, then repeat. Here is how to do it with tools you probably already own.

### Step 1: Run the content management assessment

In the SharePoint admin center, go to **Advanced management** and start the **Content Management Assessment**. Microsoft describes it as a suite of reports that helps you "find issues or risks (such as inactive or ownerless sites)" and recommends running it again every 30 days [3]. Use the first run as your baseline and keep the export. It is the "before" picture for your pilot and, later, evidence that you acted.

### Step 2: Find inactive and ownerless sites

Under **Site lifecycle management** you configure three policy types [3]:

- **Inactive site policy:** detects inactive sites and notifies site owners by email; you can download a CSV report after each run.
- **Site ownership policy:** sets a minimum number of owners or admins and notifies sites that fall below it, to "reduce the risk of ownerless sites."
- **Site attestation policy:** asks owners to confirm that the site is still needed and that owners, members, permissions and sharing settings are correct.

Start each policy in simulation mode, read the report, and only then switch to active mode with notifications. The licensing page lists simulation and active modes for all of these policies [4].

### Step 3: Archive or retire, do not just ignore

For sites that owners confirm as obsolete, Microsoft 365 Archive is the cleanest option for Copilot. Microsoft states that "Copilot isn't trained on archived content," that content, permissions and metadata stay preserved, and that "users can't access the site until it's reactivated" [3]. Note the wording: archived content stays in the tenant for compliance, but leaves the active space where Copilot and users find it.

For content that must not live forever, use retention with deletion, as explained in [unit 8 on data lifecycle management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/).

### Step 4: Keep high-risk sites out of AI while you fix them

Some sites cannot be cleaned in a week. **Restricted Content Discovery** keeps a site out of Copilot, agentic experiences and organization-wide search while leaving permissions unchanged. The path is **Sites > Active sites > [site] > Settings > Restrict content discovery > On > Save** [3]. Treat it as a bridge, not a fix: users with access can still open the files directly.

### Step 5: Mark the authoritative source

Once the domain is clean, make it obvious which location is authoritative. Give it owners, a sensitivity label, a retention label for the policy documents and a short readme page. Tell pilot users to reference that site in prompts. After 30 days, re-run the assessment [3], compare the counts and pick the next domain.

### What about structured data?

Copilot and agents increasingly read lists, Dataverse tables and Fabric data. For lakehouses and data warehouses, Microsoft Purview offered data quality in Unified Catalog: column-level rules for six dimensions (completeness, consistency, conformity, accuracy, freshness and uniqueness), scores that roll up to data products and governance domains, and scheduled scans [5]. The page itself makes the AI link: "Without trustworthy data, there's a risk of eroding trust in AI systems" [5].

There is a catch as of December 2026. The same page now carries a retirement notice: Unified Catalog and the classic Purview data governance capabilities are being retired, new data governance accounts can no longer be created, and existing capabilities remain in maintenance mode through November 12, 2027, while Microsoft consolidates data governance in Microsoft Fabric [5]. Purview data security and compliance features are not affected [5]. If you plan new data quality work, plan it with your Fabric team and check the retirement announcement linked from that page.

## The EU AI Act in December 2026: where the deadlines stand

The second video of this unit explains the AI Act from a user's point of view: obligations are spread along the supply chain, so organizations that use Copilot or ChatGPT share responsibility. It walks through the four-tier risk ladder and ends with three steps: classify your use cases, run a DPIA and keep a record of processing, and use Purview and audit logs. That structure is still correct. Two statements in it need an update.

- The video speaks of fines of "up to 7%" of revenue. Under Article 99 that ceiling applies to prohibited practices. Breaches of deployer duties and transparency duties are capped at EUR 15 million or 3% of worldwide annual turnover, whichever is higher, with a lower-of rule for SMEs [12].
- The video says the heavy high-risk duties apply "in a few years." The Digital Omnibus on AI has since fixed those dates [14].

The Omnibus, Regulation (EU) 2026/1744, was signed on July 8, 2026, published on July 24 and entered into force on July 27, 2026 [14]. As of December 2026, the key dates look like this:

| Obligation | Applies from | Source |
|---|---|---|
| Prohibited practices (Article 5) and AI literacy (Article 4) | February 2025 (Article 4 wording later softened by the Omnibus) | [8][15] |
| Transparency duties in Article 50, including deployer disclosures | August 2, 2026 | [14] |
| Watermarking for generative AI systems already on the market before August 2, 2026 | December 2, 2026 | [14] |
| New prohibitions on non-consensual intimate imagery and CSAM | December 2, 2026 | [9] |
| Stand-alone high-risk systems (Annex III, for example employment) | December 2, 2027 | [14] |
| High-risk systems as safety components of products (Annex I) | August 2, 2028 | [14] |

Microsoft's Trust Center says that Microsoft, "as an AI system provider," is implementing the Article 50 generative AI disclosures [15]. It does not describe customer duties. That part is yours.

## Provider and deployer: who owns what with Copilot

For Microsoft 365 Copilot, Microsoft builds and places the system on the market. Your organization uses it under its own authority. In AI Act language that makes you the **deployer**. The practical split looks like this:

| Topic | Microsoft (provider) | Your organization (deployer) |
|---|---|---|
| Model behavior, disclosures in the product | Implements Article 50 generative AI disclosures [15] | Discloses AI-generated content you publish where Article 50(4) requires it [11] |
| Prohibited uses | Restricted Use Policy, contract terms [15] | Does not use Copilot for any Article 5 practice, for example inferring employees' emotions [9] |
| Data protection | GDPR and EU Data Boundary commitments for Copilot [2] | DPIA, record of processing, lawful basis, information to staff |
| Data used for answers | Grounds on content the user can view [2] | Decides which content exists, who can view it and whether it is current |
| Staff competence | Publishes AI literacy resources [15] | Takes measures for AI literacy of staff [8] |
| High-risk uses | Not the intended use of Copilot [1] | If you use it that way anyway, all Article 26 duties apply [10] |

Two details from Microsoft's privacy page belong in every DPIA. Copilot is an EU Data Boundary service for EU customers, and "models provided by Anthropic as a subprocessor are currently excluded from the EU Data Boundary" [2]. If you allow those models, document the decision. Microsoft also states that prompts, responses and data accessed through Microsoft Graph are not used to train foundation models [2].

## One tenant, several risk tiers

The video's most useful point is that the same engine can move up the risk ladder depending on how people use it. Here is how typical Copilot use cases map, as of December 2026.

| Use case | Likely tier | Why | What you need |
|---|---|---|---|
| Summarize a meeting, draft an email, rewrite a paragraph | Minimal | No Annex III area, no public publication | AI literacy, normal data protection |
| Generate a press release or public web text with Copilot | Transparency (Article 50) | AI-generated text published to inform the public | Disclose AI generation unless the text went through human review or editorial control with someone holding editorial responsibility [11] |
| Create realistic images or audio of people for a campaign | Transparency (Article 50) | Deep fake content | Disclose that the content is artificially generated [11] |
| Screen or rank job applicants with a Copilot agent | High-risk | Annex III point 4(a): recruitment or selection [13] | All Article 26 duties from December 2, 2027 [10][14] |
| Suggest promotions, task allocation or terminations | High-risk | Annex III point 4(b): decisions affecting work relationships [13] | All Article 26 duties; inform workers' representatives [10] |
| Score customers' creditworthiness | High-risk | Annex III point 5(b), fraud detection excluded [13] | All Article 26 duties plus a fundamental rights impact assessment (Article 27) [17] |
| Analyze employees' emotions in Teams calls | Prohibited | Article 5(1)(f) [9] | Do not do it |

You classify use cases, not the product. That needs an inventory of how Copilot and agents are used (DSPM in unit 18, the agent register in unit 20).

## What Article 26 asks of you, mapped to Microsoft 365

If any use case lands in the high-risk rows, Article 26 applies. Here are its main duties for a typical employer, with the Microsoft 365 control that helps you meet each one [10].

| Article 26 duty | What it means in practice | Microsoft 365 or Purview support |
|---|---|---|
| Use according to instructions (para. 1) | Follow the provider's documentation and stay within intended use | Transparency Note limits [1]; acceptable-use policy; agent scoping |
| Human oversight by competent people (para. 2) | Named reviewers with training, authority and support | Approval steps in flows; reviewer role defined in the process; AI literacy training |
| Relevant and representative input data (para. 4) | The data you feed the system fits the purpose | The cleanup workflow above; data quality rules for structured data [5]; labels and retention |
| Monitoring and incident reporting (para. 5) | Watch operation, report risks, suspend use if needed | DSPM and AI observability (unit 18); communication compliance on AI interactions [6] |
| Keep logs for at least six months (para. 6) | Logs under your control retained long enough | Purview Audit: 180 days in Audit (Standard), one year by default for E5 users, longer with audit retention policies [7] |
| Inform workers' representatives and affected workers (para. 7) | Before you put the system into service at work | Works council process; intranet notice |
| Use provider information for the DPIA (para. 9) | Feed Article 13 information into your GDPR DPIA | Transparency Note and privacy documentation [1][2] |
| Inform affected persons (para. 11) | People subject to decisions are told | Candidate and employee notices |

Pay attention to the log duty. Six months is the minimum, and Audit (Standard) retains records for 180 days [7]. That is close to the line. If you run a high-risk use case, create an audit log retention policy for the relevant record types, or rely on users with Audit (Premium). Unit 18 explains which record types hold Copilot interactions.

## The duties that apply to every Copilot deployment today

Even if no use case is high-risk, two AI Act duties already apply, plus the GDPR.

**AI literacy (Article 4).** The Omnibus softened the wording. Providers and deployers must "take measures to support the development of AI literacy of their staff," considering their knowledge, experience and the context of use, and the text now says this "does not require providers or deployers to guarantee any specific level of AI literacy of any individual" [8]. In practice: role-based training, documented attendance, and guidance on what Copilot must not be used for. The first video's advice on short sessions with real files fits this duty well. Keep the training records; they are your evidence.

**Transparency (Article 50).** Since August 2, 2026, deployers must disclose deep fakes and AI-generated text published to inform the public on matters of public interest, unless the text went through human review or editorial control and a person holds editorial responsibility [11][14]. For most companies this hits marketing and communications. A simple rule works: anything Copilot drafted for publication gets a named human editor, and AI-generated images of real-looking people get a label.

**GDPR.** The AI Act does not replace the GDPR. Article 26(9) explicitly points deployers to the data protection impact assessment under GDPR Article 35 [10]. If you ran a DPIA when you introduced Copilot, revisit it whenever you add agents, new models or new data sources.

## Using Purview as your evidence system

Compliance is easier when your evidence comes from systems, not spreadsheets. Microsoft's guidance on governing AI lists these Purview building blocks [6]:

- **Compliance Manager** with regulatory templates for the EU Artificial Intelligence Act, ISO/IEC 23894:2023, ISO/IEC 42001:2023 and NIST AI RMF 1.0. Create an assessment with the EU AI Act template, assign the improvement actions to owners and attach evidence such as your training records and DPIA. Microsoft also mentions custom assessments in preview [6].
- **Communication compliance** to analyze prompts and responses entered into generative AI apps [6].
- **Data Lifecycle Management** for retention of Copilot prompts and responses, and proactive deletion that "helps reduce the risk of data overexposure in AI tools" [6].
- **eDiscovery and audit** to find inappropriate prompts and show "how, when, and where Copilot interactions occurred" [6].

A Compliance Manager score is not a legal opinion; it is a to-do list with evidence. The admin side of Compliance Manager is covered in the [M365 Administration Professional article on Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/).

## Worked example 1: HR wants Copilot to rank applicants

*Illustrative scenario.* The HR team of a 3,000-person company in Germany builds a Copilot Studio agent that reads applications from a SharePoint library and ranks candidates against the job profile. They ask IT to "just turn it on."

**Classification.** Recruitment and selection is Annex III point 4(a) [13]. The use case is high-risk. Because the agent is built in-house on Microsoft's platform, the legal team also needs to check whether the company takes on provider duties for the agent itself. That question goes to counsel, not to IT.

**Timeline.** The high-risk duties apply from December 2, 2027 [14]. That is not a reason to wait. The GDPR and the works council rules apply now, and the Transparency Note already advises caution for employment decisions [1].

**Data quality.** The job profiles in the library date from 2021 to 2026, several are drafts, and two contain criteria the company dropped. Article 26(4) requires relevant and representative input data [10]. HR cleans the library first: one approved profile per role, an owner, a retention label, old drafts deleted.

**Oversight.** Two recruiters are named reviewers. The agent suggests, people decide, and every rejection is checked by a human. The process is written down.

**Logs.** The company has Audit (Standard) for most users. Compliance creates an audit log retention policy for the record types the agent produces, so logs exceed the six-month minimum [7][10].

**Information.** The works council is informed before go-live, and candidates are told that an AI system supports the pre-selection [10].

**Result.** The project starts six weeks later than HR wanted, with a DPIA, a Compliance Manager assessment and a clean library.

## Worked example 2: cleaning the policy library before a pilot

*Illustrative scenario.* In week one of a 200-user pilot at an insurer, Copilot quotes an expense limit that changed two years ago. The content management assessment shows 41 inactive and 9 ownerless sites in the policy area [3]. Owners confirm 30 as obsolete, and they go to Microsoft 365 Archive. The rest get two owners and an attestation policy; one mixed site is set to Restricted Content Discovery until cleanup ends [3]. Three weeks later, pilot users get the current limit with a citation to the approved page, and the champions share the example. That is the ADKAR "desire" step from the first video, earned with data instead of slides.

## Common mistakes

- **Classifying the product instead of the use case.** "Copilot is minimal risk" is true for email drafts and false for applicant ranking [13].
- **Quoting old deadlines.** Plans that still say "high-risk from August 2026" predate the Omnibus [14]. Plans that ignore August 2, 2026 for transparency are also wrong.
- **Treating data cleanup as an IT project.** Owners decide what is current. Without site owners and attestation, cleanup decays within a year.
- **Relying on default audit retention for high-risk uses.** 180 days is barely above the six-month minimum and leaves no margin for late investigations [7][10].
- **Using Restricted Content Discovery as a permanent fix.** It hides content from Copilot and search but changes no permissions [3].
- **Training once.** AI literacy is a continuing measure, and features change every month [8].

## Limits and licensing (as of December 2026)

- **SharePoint Advanced Management:** If at least one user in the tenant has a Microsoft Copilot license, SharePoint admins get the SAM features that support Copilot deployment, including site ownership, inactive sites and attestation policies, the content management assessment, Restricted Content Discovery, data access governance reports and site access reviews. Restricted site creation by apps requires the SAM Plan 1 add-on [4].
- **Purview data quality** for structured data is billed through Data Governance Processing Unit pay-as-you-go meters and is in retirement with maintenance mode through November 12, 2027 [5].
- **Audit retention:** 180 days for Audit (Standard); one year by default for Entra ID, Exchange and SharePoint activity for users with E5 or the relevant add-ons; longer with audit retention policies [7].
- **Compliance Manager** lists the EU AI Act, ISO/IEC 42001 and NIST AI RMF templates as premium. A5/E5/G5 tenants can choose any three premium regulations free [16].
- **Legal status:** The AI Act text and guidance keep moving. The Commission publishes practical AI literacy examples under Article 4(2) [8]. Review this mapping at least every six months with legal counsel.

## FAQ

### Does the EU AI Act apply to Microsoft 365 Copilot users?

Yes. Microsoft is the provider, and your organization is the deployer. Every deployer owes AI literacy measures and Article 50 transparency where it applies. High-risk deployer duties apply only to high-risk use cases, such as recruitment or credit scoring [8][11][13].

### Is Microsoft 365 Copilot a high-risk AI system?

Not by default. The risk tier depends on the use case. Drafting and summarizing are not listed as high-risk. Using Copilot or an agent to select applicants or make decisions about work relationships falls under Annex III [13].

### When do the EU AI Act high-risk rules apply after the Digital Omnibus?

For stand-alone high-risk systems listed in Annex III, from December 2, 2027. For high-risk safety components of products, from August 2, 2028. Transparency duties in Article 50 applied from August 2, 2026 [14].

### What are the fines for deployers under the EU AI Act?

Up to EUR 15 million or 3% of worldwide annual turnover, whichever is higher, for breaches of deployer duties and transparency duties. Prohibited practices can cost up to EUR 35 million or 7%. SMEs get the lower of the two amounts [12].

### How do I stop Copilot from using outdated documents?

Find inactive and ownerless sites with SharePoint Advanced Management, archive obsolete sites with Microsoft 365 Archive, delete drafts with retention, and keep one owned, labeled location per policy. Use Restricted Content Discovery for sites you cannot clean yet [3].

### Do we need AI literacy training for Copilot users?

Yes. Article 4 requires providers and deployers to take measures to support AI literacy of staff who use AI systems on their behalf. After the Omnibus it does not require a guaranteed level per person, but you need to show the measures [8].

## Conclusion and next steps

Data quality and AI regulation meet at one sentence in Article 26: input data must be relevant and representative for the purpose [10]. For most Copilot use, that is an adoption issue. For high-risk use, it becomes a legal one. In both cases the work is the same: know your use cases, clean the content they rely on, keep logs long enough and train people.

Next steps:

1. Build an inventory of Copilot and agent use cases and classify each against Article 5, Article 50 and Annex III.
2. Run the SharePoint Advanced Management content management assessment and clean one domain end to end.
3. Set a rule for AI-generated content you publish, with a named human editor.
4. Check audit retention against the six-month minimum for any high-risk use.
5. Create a Compliance Manager assessment with the EU AI Act template and attach your evidence.
6. Put the December 2, 2027 deadline into your roadmap now, not in 2027.

Continue with [unit 20 on the attack surface and an AI GRC agent](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-grc-agent-purview/), which turns Purview audit data into automated compliance reports. For the permission side of Copilot, revisit [unit 16 on Copilot and broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/) and [unit 11 on SharePoint governance for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-governance-for-ai/). All units are on the [course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

**Glossary on m365.fm:** [EU AI Act](https://www.m365.fm/entity/eu-ai-act/) · [Data quality](https://www.m365.fm/entity/data-quality/) · [GDPR](https://www.m365.fm/entity/gdpr/) · [Compliance Manager](https://www.m365.fm/entity/compliance-manager/) · [SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/) · [Restricted Content Discovery](https://www.m365.fm/entity/restricted-content-discovery/) · [EU Data Boundary](https://www.m365.fm/entity/eu-data-boundary/) · [ADKAR model](https://www.m365.fm/entity/adkar-model/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026. (S) = opened in this session. Dates are the page date shown ("Last updated" or ms.date). This article is not legal advice.

1. Transparency Note for Microsoft 365 Copilot (November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-transparency-note (S)
2. Data, Privacy, and Security for Microsoft 365 Copilot (November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (S)
3. Get ready for Microsoft 365 Copilot and agents with SharePoint Advanced Management (November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
4. SharePoint Advanced Management licensing: features in Microsoft 365 Copilot licenses (August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-licensing (S)
5. Data quality overview, Microsoft Purview Unified Catalog, with retirement notice (November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-quality-overview (S)
6. Govern AI apps and data for regulatory compliance (updated September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/security/security-for-ai/govern (S)
7. Search the audit log (June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-search (S)
8. AI Act, Article 4: AI literacy (consolidated text as at July 27, 2026). European Commission AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4 (S)
9. AI Act, Article 5: Prohibited AI practices. European Commission AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5 (S)
10. AI Act, Article 26: Obligations of deployers of high-risk AI systems. European Commission AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26 (S)
11. AI Act, Article 50: Transparency obligations. European Commission AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50 (S)
12. AI Act, Article 99: Penalties. European Commission AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-99 (S)
13. AI Act, Annex III: High-risk AI systems referred to in Article 6(2). European Commission AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/annex-3 (S)
14. EU AI Omnibus enters into force, amending the AI Act (2026). White & Case. https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act (S)
15. EU AI Act. Microsoft Trust Center. https://www.microsoft.com/en-us/trust-center/compliance/eu-ai-act (S)
16. Compliance Manager regulations list (last updated March 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager-templates-list (S)
17. AI Act, Article 27: Fundamental rights impact assessment for high-risk AI systems. European Commission AI Act Service Desk. https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-27 (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 19 "Data quality and AI regulation". Videos: 7MFLaeAS8zw (Copilot rollout: fix your data first, pilot, ADKAR, training) and vOOolVMhCPk (Copilot and the EU AI Act: risk ladder, Copilot vs ChatGPT, DPIA, Purview, audit).
- Outdated in video vOOolVMhCPk: "up to 7% of revenue" applies to prohibited practices only (deployer and transparency duties: EUR 15 million or 3%) [12]; "high-risk duties in a few years" is now fixed at December 2, 2027 / August 2, 2028 by the Digital Omnibus [14]. Both flagged in the text. Video 7MFLaeAS8zw has no dated claims that needed correction.
- Boundaries: oversharing remediation is unit 13, DSPM setup and Copilot audit record types are unit 18, retention mechanics are unit 8. Only linked. The other new course's EU AI Act article is not linked (not live).
- Worked examples are illustrative and marked as such; the site counts in example 2 are invented.
- Source [14] is a law firm summary; dates were cross-checked against the AI Act Service Desk consolidated text "as at 27 July 2026" [8] and the Article 5 page summary (December 2, 2026 for new prohibitions) [9]. The Service Desk page for Article 26 shows no Omnibus amendments.
- Volatile: AI Act dates and guidance [8][14], SAM licensing [4], Purview data governance retirement [5], EU Data Boundary subprocessor exclusion [2]. Recheck quarterly.
- Compliance Manager template licensing: closed in Round A with [16] (AI templates listed as premium; A5/E5/G5 choose any three premium regulations free). Same wording as the AI Transformation Leader article `eu-ai-act-compliance`.

## Review log

### Round 1: draft 2026-12-04

- Sources [1] to [15] opened today with WebFetch.
- Internal links: course page (3x), unit 18 (previous), unit 20 (next, 2x), units 3, 8, 11, 13, 15, 16 (text references or links); M365 Administration Professional article compliance-manager-records-management; entities eu-ai-act, data-quality, gdpr, compliance-manager, sharepoint-advanced-management, restricted-content-discovery, eu-data-boundary, adkar-model, mirko-peters (all in data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4590. No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [14]: Regulation (EU) 2026/1744, signed July 8, published in the Official Journal July 24, in force July 27, 2026; Annex III December 2, 2027; Annex I August 2, 2028; Article 50 from August 2, 2026; watermarking grace to December 2, 2026 for systems on the market before August 2, 2026; Article 4 softened. Added the regulation number and publication date so the text matches the AI Transformation Leader article `eu-ai-act-compliance` (which also cites Article 111(2) for the 2030 public-authority date, not needed here). [14] gives no date for the new prohibitions; that row stays on [9].
- Re-opened [5]: retirement notice, maintenance mode through November 12, 2027, six dimensions, DGPU billing confirmed (last updated November 12, 2026).
- Compliance Manager licensing: opened [16]; limits bullet now states premium status and the A5/E5/G5 "any three" rule.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered before the first H2; SEO table, FAQ (6), course page (2x), prev/next links (units 18 and 20) checked.
- Expert fix: deployers that score creditworthiness (Annex III point 5(b)) must also perform a fundamental rights impact assessment under Article 27; added to the risk-tier table with new source [17] (Article 27(1) opened today on the AI Act Service Desk).
- Cut one filler sentence to stay under the cap. Word count 4595.
