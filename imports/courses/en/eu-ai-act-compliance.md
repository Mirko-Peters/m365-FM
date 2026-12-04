# SEO metadata

| Field | Value |
|---|---|
| Meta title | EU AI Act and Copilot: What Deployers Must Do (2026) (52 characters) |
| Meta description | What the EU AI Act means for Copilot and agent projects after the Digital Omnibus: roles, risk tiers, dates, deployer duties and Microsoft 365 controls. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-transformation-leader/eu-ai-act-compliance/` |
| Main keyword | EU AI Act Copilot |
| Search intent | Informational and strategic: "We use Microsoft 365 Copilot and build agents. What does the EU AI Act require from us, by when, and which parts does Microsoft cover?" Audience: business and IT leaders, compliance and data protection leads, AI program owners in organizations active in the EU |
| Secondary keywords | EU AI Act deployer obligations, EU AI Act Copilot compliance, Digital Omnibus AI Act new deadlines, EU AI Act high-risk December 2027, AI literacy Article 4, EU AI Act Copilot Studio agents, EU AI Act fines 7 percent, Compliance Manager EU Artificial Intelligence Act template, Copilot emotion inference Teams meetings |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4584 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "EU AI Act Microsoft 365 Copilot compliance deployer guide" and "Digital Omnibus AI final Official Journal high-risk December 2027". Assessment based on the result titles and snippets plus the pages opened for this article.

| Page | Strengths | Gaps |
|---|---|---|
| microsoft.com Trust Center "EU AI Act" | official position on prohibited practices, Article 50 disclosures, AI literacy resources | written from the provider side; says little about what a customer must do |
| blogs.microsoft.com "Innovating in line with the European Union's AI Act" (January 2025) | Microsoft's compliance program in its own words | predates the Digital Omnibus, so its timeline is outdated |
| Vendor and consultancy guides (Rencore, EPC Group, AppSource readiness offers, hashnode SME guide) | checklists for Microsoft 365 tenants | mostly tool-led; several still name August 2, 2026 as the high-risk deadline; little on when an agent builder becomes a provider |
| Law firm updates on the Digital Omnibus (Orrick, Cuatrecasas, White & Case, Lewis Silkin) | precise legal changes and dates | no link to Copilot, agents or Microsoft 365 controls |

**Gaps this article fills:** No single page connects the amended AI Act (after Regulation (EU) 2026/1744) with concrete Copilot and Copilot Studio scenarios for leaders: who is provider and who is deployer, how the same tool moves between risk tiers, which dates now apply, which duties fall on the customer, and which Microsoft 365 controls produce the evidence. The article also corrects the timeline and fine figures used in the unit video.

---

# EU AI Act and Copilot: What Deployers Must Do Now and by 2027

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** When your organization uses Microsoft 365 Copilot or agents, Microsoft is the provider and you are the deployer under the EU AI Act. Most Copilot use is not high-risk, so your main duties today are AI literacy for staff, transparency where AI output reaches the public, and staying away from prohibited uses such as inferring employees' emotions [3][9][17]. The picture changes when you point Copilot or a custom agent at an Annex III purpose like recruiting or performance assessment: then deployer duties apply from December 2, 2027, and you may even become the provider [1][5][8]. This is not legal advice; involve your legal and data protection teams.

> **Key takeaways**
> - The Digital Omnibus on AI, Regulation (EU) 2026/1744, was published on July 24, 2026 and moved the Annex III high-risk date from August 2, 2026 to December 2, 2027 [1][2].
> - Risk depends on the use, not the product. The same Copilot license can support a minimal-risk email draft and a high-risk candidate ranking [5][7].
> - If you change the intended purpose of a general-purpose AI system so that it becomes high-risk, you are treated as a provider [8].
> - AI literacy still applies to deployers after the Omnibus, in a softened form without a fixed literacy level [2].
> - Fines reach 7% of worldwide turnover only for prohibited practices. Breaches of deployer and transparency duties are capped at 3% or EUR 15 million [4].
> - Microsoft gives you building blocks (privacy commitments, Purview Audit, Compliance Manager's EU Artificial Intelligence Act template), but it does not classify your use cases for you [10][11][12].

> **About this unit:** This is unit 15 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains what the EU AI Act means for Copilot and agent projects. The previous unit covers [runaway agents and human checkpoints](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/); the next unit covers [where Copilot is really governed](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/).

## Why the EU AI Act is a leadership topic, not a vendor topic

The unit video, "Microsoft Copilot & EU AI Act: How to Avoid 7% Revenue Fines", opens with the right point: the AI Act spreads duties across the whole supply chain. Buying a tool from a large vendor does not move all responsibility to the vendor. The video then compares Copilot, with its built-in Microsoft 365 governance, to standalone ChatGPT, where you build more of the compliance yourself, and ends with a checklist: classify the use case, run a data protection impact assessment, use Purview and audit logs, and train staff.

That checklist still holds. Three statements in the video need an update as of December 2026:

- **The fine figure.** "Up to 7% of revenue" applies to prohibited practices only. Deployer duties and transparency duties carry a lower cap of EUR 15 million or 3% of worldwide turnover, whichever is higher [4].
- **The dates.** The Digital Omnibus moved the high-risk deadlines. Anything that says "high-risk rules apply from August 2026" is out of date [1][2].
- **"Compliance by design."** Microsoft builds Copilot to meet its own provider duties and gives you controls. Whether a given use is allowed, high-risk or transparent enough is still your call. Our podcast episode [Copilot's "compliant by design" claim exposed](https://www.m365.fm/show/episodes/copilots-compliant-by-design-claim-exposed/) goes deeper on that gap.

For leaders, the practical question is not "is Copilot compliant?" but "which of our Copilot and agent uses fall into which tier, and who owns each one?"

## Provider or deployer: where your organization stands

The AI Act assigns duties by role. Two roles matter for Copilot projects.

| Role | Who it is in a Copilot project | Typical duties |
|---|---|---|
| Provider | Microsoft for Microsoft 365 Copilot, Copilot Chat and Microsoft-built agents; model makers for the models behind them | design, documentation, marking of synthetic content, conformity for high-risk systems |
| Deployer | Your organization, when it uses these systems under its own authority | AI literacy, transparency toward people affected, deployer duties for high-risk uses [3][9] |

Microsoft describes its own side on the Trust Center: it has put prohibited practices into its company-wide Restricted Use Policy and is "implementing required generative AI disclosures" under Article 50, taking the Digital Omnibus into account [9]. Its Copilot privacy page adds that Microsoft "is committed to complying with all laws and regulations applicable to Microsoft, including the EU AI Act" [10]. Note the words "applicable to Microsoft". Your duties as deployer are separate.

### When a deployer becomes a provider

This is the part many Copilot programs miss. Article 25 treats a deployer as the provider of a high-risk system when it does one of three things [8]:

1. It puts its own name or trademark on a high-risk system already on the market.
2. It makes a substantial modification to a high-risk system.
3. It modifies the intended purpose of a system that was not high-risk, "including a general-purpose AI system", so that it becomes high-risk.

Point 3 is the agent trap. A Copilot Studio agent that HR builds to screen applications, rank candidates or score employee performance gives a general-purpose model a high-risk purpose. At that moment your organization is no longer just a user. It carries provider duties for that agent, from risk management to documentation. A generic "help me write a job ad" prompt does not do this. A purpose-built screening agent does.

## The risk ladder applied to Copilot

The video's four-tier ladder is the right mental model. Here it is with Copilot and agent examples. The classification is ours; the legal tests come from the cited articles.

| Tier | Legal basis | Copilot and agent examples | What it means for you |
|---|---|---|---|
| Prohibited | Article 5 [17] | Asking Copilot to infer how an employee feels from meeting transcripts; social scoring of staff | Do not do it. Block where you can. |
| High-risk | Article 6 and Annex III [5][7] | Agent that screens or ranks applicants; agent that recommends promotions or monitors performance; credit or benefit decisions | Deployer duties from December 2, 2027; possible provider role [1][8] |
| Transparency | Article 50 [6] | Customer-facing agent on your website; AI-written text published to inform the public on matters of public interest; deepfake images or video | Tell people they deal with AI or that content is artificial |
| Minimal | No specific duties beyond AI literacy | Drafting emails, summarizing internal documents, meeting recaps, Excel analysis | Normal governance, training, data protection |

### The same tool on different steps

Annex III point 4 lists "employment, workers' management and access to self-employment" as a high-risk area. It covers systems for "recruitment or selection of natural persons" and systems "to make decisions affecting terms of work-related relationships", including task allocation based on personal traits and monitoring of performance [5].

So an HR manager who asks Copilot to tidy the wording of an interview guide is in the minimal tier. The same manager who builds an agent that reads 400 CVs and returns a shortlist is in Annex III territory.

Article 6(3) offers a way out for some Annex III uses. A system is not high-risk when it does not materially influence decisions and meets at least one condition: it performs "a narrow procedural task", improves "the result of a previously completed human activity", detects deviations from earlier decision patterns without replacing human review, or performs "a preparatory task" [7]. Two limits apply. First, the exception never applies to profiling: an Annex III system "shall always be considered to be high-risk where the AI system performs profiling of natural persons" [7]. Second, a provider relying on the exception must document the assessment before use and register the system [7]. If your organization became the provider through Article 25, that paperwork is yours.

### The prohibited tier is closer than you think

Article 5(1)(f) prohibits "the use of AI systems to infer emotions of a natural person in the areas of workplace and education institutions", except for medical or safety reasons [17]. Copilot in Teams meetings can answer many questions about a meeting. Microsoft offers a control for exactly this risk: **limited mode**. When enabled for an Entra group, Copilot in Teams meetings does not respond to questions about "inferring emotions, behavior, or judgments" [15]. It is off by default and is configured through Microsoft Graph, not a simple toggle in the Copilot settings page [15].

Whether a single prompt about the mood in a meeting counts as an "AI system to infer emotions" is a legal question we cannot settle here. Leaders can still reduce exposure: enable limited mode for all users in EU entities, and state in the AI use policy that Copilot must not be used to assess employees' feelings or personalities.

Two new prohibitions apply since December 2, 2026: generating non-consensual intimate imagery of identifiable people and sexual material involving minors [1][17]. For deployers, the new ban applies when the system is used for the specific purpose of creating such material [2]. This matters for image generation features and for any agent with an image model behind it.

## The timeline after the Digital Omnibus

The Digital Omnibus on AI amends the AI Act. It is Regulation (EU) 2026/1744 of July 8, 2026, published in the Official Journal on July 24, 2026 [2]. Law firm summaries describe it as in force since late July 2026 [1][2].

| Date | What applies | Relevance for Copilot programs |
|---|---|---|
| February 2025 | First provisions, including prohibited practices and AI literacy [9] | Policy and training should already exist |
| August 2, 2026 | Article 50 transparency duties [6] | Customer-facing agents, published AI text, deepfakes |
| December 2, 2026 | Marking deadline for generative systems placed on the market before August 2, 2026; new Article 5 prohibitions [1][2] | Mainly provider side; review image generation use |
| December 2, 2027 | Annex III high-risk systems (previously August 2, 2026) [1][2] | HR, credit, education, essential services agents |
| August 2, 2028 | Annex I high-risk systems in regulated products [1][2] | Rarely relevant for Microsoft 365 work |
| August 2, 2030 | Deadline for providers and deployers of high-risk systems intended for public authorities, Article 111(2) [18] | Public sector customers |

All dates as of December 2026. The Omnibus also created a "small mid-cap" category, companies with fewer than 750 employees and turnover up to EUR 150 million or a balance sheet up to EUR 129 million, with tailored penalty caps [1].

Leaders should not read the extra year as permission to wait. Agents built in 2026 for HR or finance will still be running in December 2027. Building them with documentation and human oversight now is cheaper than retrofitting.

## What deployers must do

### 1. AI literacy for everyone who uses or runs AI

Article 4 survived the Omnibus. The Commission had proposed to remove the direct duty, and Parliament reinstated it in a revised form [2]. Providers and deployers must take measures to support the AI literacy of staff and others who operate AI systems on their behalf, considering their knowledge, experience, training and the context of use. The new text "does not require a specific literacy level of anyone in particular" [2].

For a Copilot program this means: role-based training, recorded and repeatable. A one-off launch webinar is weak evidence. The unit on [a governed learning center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/) shows how to build one. Microsoft links an AI literacy guide and an Article 4 overview from its Trust Center [9].

### 2. Transparency where AI output leaves the building

Article 50 has two deployer duties that matter for Microsoft 365 work [6]:

- **Deepfakes.** If you generate or manipulate image, audio or video content that is a deepfake, disclose that it is artificial. For artistic or satirical works the disclosure can be light.
- **Public-interest text.** If you publish AI-generated text "with the purpose of informing the public on matters of public interest", disclose it. The duty does not apply where the content "has undergone a process of human review or editorial control" and someone holds editorial responsibility.

The duty to tell people they are talking to an AI sits with the provider of the system [6]. If your organization builds and publishes a customer-facing agent, treat that duty as yours in practice: say clearly in the first message that the user is talking to an AI agent. The information must be given "at the latest at the first interaction" [6].

### 3. Deployer duties for high-risk uses

If a use falls into Annex III and no exception applies, Article 26 lists what deployers must do [3]:

- Use the system according to the provider's instructions for use.
- Assign human oversight to people "who have the necessary competence, training and authority".
- Where you control the input data, make sure it is "relevant and sufficiently representative".
- Monitor operation; if a risk appears, inform the provider and suspend use; report serious incidents.
- Keep logs under your control "of at least six months".
- Inform workers' representatives and affected workers before using the system at the workplace.
- Use the provider's information for your data protection impact assessment under GDPR Article 35.
- Inform people when a high-risk system makes or assists decisions about them.

The workplace notice is a point leaders often forget. In Germany and other countries with works councils, it lines up with existing co-determination processes. Start those talks early.

### 4. Know the fine structure

| Breach | Maximum fine (higher of the two) | SMEs |
|---|---|---|
| Prohibited practices (Article 5) | EUR 35 million or 7% of worldwide annual turnover | lower of the two [4] |
| Deployer duties (Article 26), transparency (Article 50) and other operator duties | EUR 15 million or 3% | lower of the two [4] |
| Incorrect or misleading information to authorities | EUR 7.5 million or 1% | lower of the two [4] |

The Omnibus extends the "lower of the two" rule for some fines to small mid-caps and gives the AI Office its own enforcement powers for systems built on general-purpose models from the same provider [1][2][4].

## What Microsoft covers and what stays with you

Microsoft's commitments help, but they are scoped. The table maps the Microsoft side to the customer side.

| Area | What Microsoft states | What stays with you |
|---|---|---|
| Model training | "Prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs" [10] | Decide which data Copilot may reach at all |
| Data location | EU traffic stays within the EU Data Boundary; models from Anthropic as a subprocessor are "currently excluded from the EU Data Boundary" [10] | Decide whether to allow those models for EU users; record it |
| Permissions | Copilot "only surfaces organizational data to which individual users have at least view permissions" [10] | Fix oversharing before scaling |
| Prohibited practices | Restricted Use Policy at Microsoft [9] | Your own AI use policy for staff |
| Synthetic content | Microsoft implements generative AI disclosures as provider [9] | Disclosure for content you publish |
| Evidence | Purview Audit, retention, eDiscovery, Compliance Manager [11][13] | Turn them on, set retention, assign owners |

The Anthropic exception is a good example of why the deployer role matters. If your data protection policy requires EU processing, someone has to decide whether those models stay available to EU users, and that decision should be written down.

## Map the duties to Microsoft 365 controls

Leaders do not configure Purview, but they decide which evidence must exist. This table translates AI Act duties into Microsoft 365 controls you can ask your IT and compliance teams for.

| AI Act duty | Microsoft 365 control | Note as of December 2026 |
|---|---|---|
| Inventory of AI uses and agents | Agent registry in the Microsoft 365 admin center (Agent 365) | Shows owner, usage and risk signals per agent; Agent 365 is licensed per user [16] |
| AI literacy evidence | Learning center, Viva Learning, training records | Article 4 needs measures, not a certificate level [2] |
| Logs of at least six months (high-risk uses) | Purview Audit with CopilotInteraction records [13] | Audit (Standard) keeps records 180 days; longer needs E5-level or add-on licenses and a retention policy [14] |
| Data protection impact assessment | Your DPIA process plus Microsoft documentation | Article 26(9) links the two [3] |
| Controls framework | Compliance Manager premium template "EU Artificial Intelligence Act" | Also ISO/IEC 42001 and NIST AI RMF templates; A5/E5/G5 tenants can pick three premium regulations free [12] |
| Prevent sensitive data in prompts | DLP location "Microsoft 365 Copilot and Copilot Chat"; sensitivity labels | Copilot honors label encryption and usage rights [11] |
| Detect misuse | Communication Compliance, Insider Risk "Risky AI usage" template | Detects prompt injection attempts and policy violations [11] |
| No emotion inference in meetings | Copilot limited mode for Teams meetings | Off by default; set per Entra group via Graph [15] |

Two details deserve attention.

**Six months versus 180 days.** Article 26(6) asks for logs "of at least six months" for high-risk systems [3]. Audit (Standard) retains records for 180 days by default [14]. That is close to six months but leaves no buffer, and it only covers what Purview captures. For a high-risk agent, set an audit log retention policy of at least one year (which needs Microsoft 365 E5, Purview Suite or an E5 eDiscovery and Audit add-on for the users concerned) and keep the agent's own conversation logs [14].

**What the audit record holds.** The CopilotInteraction record shows who interacted, when, where and which files or sites were accessed, including their sensitivity labels [13]. Prompt and response text itself is stored in the user's mailbox and found through eDiscovery, not in the audit record [11]. Plan your evidence with both in mind.

## Worked example: classifying five use cases in one company

A manufacturer with 3,000 employees in Germany and Austria has 1,200 Copilot licenses and a small Copilot Studio team. The AI program lead runs a classification workshop with HR, legal, the data protection officer and IT. The results:

| Use case | Tier | Reasoning | Action |
|---|---|---|---|
| Sales teams draft customer emails with Copilot | Minimal | No Annex III purpose | Training, normal governance |
| Website agent answers product questions | Transparency | Customers interact with AI [6] | First message says it is an AI agent; human handover |
| HR agent summarizes each applicant's CV for the recruiter | High-risk candidate | Recruitment is Annex III [5]; a summary might qualify as a "preparatory task" under Article 6(3), but summaries of individuals can drift into profiling [7] | Legal review; if built, document as provider [8], plan oversight, notify works council [3] |
| Managers ask Copilot "how engaged did the team seem?" after meetings | Possibly prohibited | Emotion inference at work [17] | Policy ban; enable limited mode [15] |
| Quality team summarizes machine reports | Minimal | No natural persons assessed | None beyond basics |

The workshop takes half a day. The output is one page per use case with owner, tier, reasoning and next review date. Legal signs off the two borderline cases. The HR agent is paused until the oversight design is approved. That one decision protects the company more than any configuration change.

## A 90-day plan for leaders

**Days 1 to 30: know what you run.**

1. Name an accountable owner for AI Act compliance, usually in legal or compliance, with a deputy in IT.
2. Pull the agent inventory from the agent registry and add Copilot use cases from your adoption program [16]. Link it to the work in the unit on [stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/).
3. Classify each use case with the four tiers above. Flag anything touching hiring, performance, credit, education or access to services.

**Days 31 to 60: close the obvious gaps.**

4. Update the AI use policy: no emotion inference about colleagues, no automated decisions about people without human review, disclosure rules for published content.
5. Enable Teams meeting limited mode for EU users after a short legal check [15].
6. Ask IT for audit settings: Copilot interactions captured, retention set per use case tier [13][14].
7. Start a Compliance Manager assessment with the EU Artificial Intelligence Act template if your license allows [12].

**Days 61 to 90: prepare for December 2027.**

8. For each high-risk candidate, decide: redesign to stay outside Annex III, stop, or build with full provider or deployer documentation.
9. Plan human oversight with named people who have "the necessary competence, training and authority" [3]. The unit on [human checkpoints](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/) shows the patterns.
10. Add serious-incident reporting to your AI incident process. The unit on [when AI goes wrong](https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/) covers the response side.

## Common mistakes

- **Treating the vendor's compliance as yours.** Microsoft's statements cover Microsoft's duties [9][10]. Deployer duties stay with you.
- **Classifying the tool instead of the use.** "Copilot is limited risk" is not a valid statement. Each use case gets its own tier [5][7].
- **Building HR agents as a quick win.** Recruitment and performance agents sit in Annex III and can make you a provider [5][8].
- **Quoting the old timeline.** High-risk duties for Annex III now start December 2, 2027 [1][2].
- **Assuming the 7% fine applies to everything.** It applies to prohibited practices; most deployer breaches are capped at 3% [4].
- **Relying on default audit retention for high-risk uses.** 180 days leaves no margin against a six-month duty [3][14].
- **Forgetting the works council.** Article 26(7) requires informing workers' representatives before a high-risk system is used at work [3].
- **Skipping AI literacy because the Omnibus "removed it".** It did not; it softened it [2].

## Limits and licensing as of December 2026

- **The law is still moving.** Commission guidelines, codes of practice and harmonized standards keep arriving. Microsoft names the Code of Practice on Transparency of AI-generated Content and the Article 50 guidelines as inputs to its own disclosures [9]. Recheck dates and duties every quarter.
- **Compliance Manager.** The EU Artificial Intelligence Act, ISO/IEC 42001:2023, ISO/IEC 23894:2023 and NIST AI RMF 1.0 templates are premium regulations. Every tenant gets the Microsoft Data Protection Baseline; A5/E5/G5 customers can choose three premium regulations at no cost [12]. The page says "any three" and lists the AI templates as premium, so they qualify.
- **Audit.** Copilot and Microsoft AI app activity is included in Audit (Standard). Audit records for non-Microsoft AI apps use pay-as-you-go billing and are kept 180 days [13]. Retention beyond 180 days needs E5-level licensing or add-ons; ten years needs a separate add-on [14].
- **Agent 365.** Generally available for the commercial segment, licensed per user; Microsoft says it "works best when using Microsoft E5 as a pre-requisite" [16].
- **Limited mode.** Applies to Copilot in Teams meetings only, per Entra group, configured through Microsoft Graph [15].
- **EU Data Boundary.** Anthropic models used as a Microsoft subprocessor are currently outside it [10].
- **No product makes you compliant.** Controls produce evidence. Classification, oversight design and notices are decisions only your organization can make.

## FAQ

### Does the EU AI Act apply to Microsoft 365 Copilot?

Yes. Microsoft is the provider and must meet provider duties [9][10]. Your organization is a deployer when it uses Copilot under its own authority. For everyday productivity use, the main deployer duties are AI literacy and avoiding prohibited uses [2][17]. High-risk duties only apply if you use Copilot or an agent for an Annex III purpose [5].

### Is Copilot a high-risk AI system?

Not by itself. Risk follows the use. Drafting and summarizing are minimal risk. Using Copilot or an agent to select candidates, decide on promotions or monitor performance falls under Annex III point 4 [5]. If such a use turns a general-purpose system into a high-risk one, you may be treated as the provider [8].

### When do the EU AI Act high-risk rules apply now?

After the Digital Omnibus, Annex III high-risk systems must comply from December 2, 2027, and Annex I systems in regulated products from August 2, 2028, as of December 2026 [1][2].

### Do we still need AI literacy training after the Digital Omnibus?

Yes. Article 4 still requires providers and deployers to take measures to support the AI literacy of their staff. The revised text does not require a specific literacy level [2].

### Can Copilot analyze emotions in Teams meetings under the EU AI Act?

Inferring emotions of people at work is a prohibited practice under Article 5(1)(f), except for medical or safety reasons [17]. Microsoft offers limited mode, which stops Copilot in Teams meetings from answering questions about emotions, behavior or judgments for a chosen group [15]. Get legal advice on your exact use.

### What are the EU AI Act fines for companies using Copilot?

Up to EUR 35 million or 7% of worldwide turnover for prohibited practices; up to EUR 15 million or 3% for breaches of deployer or transparency duties; up to EUR 7.5 million or 1% for misleading information to authorities. SMEs get the lower of the two figures [4].

### Does Microsoft Purview have an EU AI Act template?

Yes. Compliance Manager lists "EU Artificial Intelligence Act" as a premium regulation template, next to ISO/IEC 42001 and the NIST AI RMF [12]. It helps you track controls and evidence; it does not classify your use cases.

### Is a Copilot Studio agent covered by the EU AI Act?

Yes, like any AI system. A customer-facing agent triggers transparency duties [6]. An agent built for an Annex III purpose such as recruitment makes it a high-risk system, and your organization may carry provider duties for it [5][8].

## Conclusion and next steps

The EU AI Act does not stop Copilot projects. It asks leaders to know what each AI use does to people and to keep proof of it. For most Copilot work, that means training, clear rules and sensible logging. For agents that touch hiring, performance or access to services, it means a design decision before the build, because those agents can turn your organization into a provider.

Next steps:

1. Run the classification workshop from the worked example within the next month.
2. Write the three policy rules now: no emotion inference, no unreviewed decisions about people, disclosure of published AI content.
3. Ask IT to confirm audit capture and retention for Copilot and agents, and to check limited mode for EU users.
4. Put December 2, 2027 in the program plan for every high-risk candidate.
5. Continue with unit 16 on [where Copilot is really governed](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/), which turns these duties into an operating model across admin centers and tenants.

The full course outline is on the **[AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/)**. For background terms, see the m365.fm entries on the [EU AI Act](https://www.m365.fm/entity/eu-ai-act/), the [data protection impact assessment](https://www.m365.fm/entity/data-protection-impact-assessment/), [Compliance Manager](https://www.m365.fm/entity/compliance-manager/) and [Microsoft Purview Audit](https://www.m365.fm/entity/microsoft-purview-audit/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page where available. Legal sources are summaries and article texts, not legal advice.

1. EU AI Act Update: Digital Omnibus Finalizes 8 Compliance Changes (July 29, 2026). Orrick. https://www.orrick.com/en/Insights/2026/07/EU-AI-Act-Update-Digital-Omnibus-Finalizes-8-Compliance-Changes (S)
2. Digital Omnibus on AI has been published (July 24, 2026). Cuatrecasas, Albert Agustinoy and Mireia Sala. https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published (S)
3. EU AI Act, Article 26: Obligations of deployers of high-risk AI systems. artificialintelligenceact.eu. https://artificialintelligenceact.eu/article/26/ (S)
4. EU AI Act, Article 99: Penalties (consolidated text including SMC rule). artificialintelligenceact.eu. https://artificialintelligenceact.eu/article/99/ (S)
5. EU AI Act, Annex III: High-risk AI systems referred to in Article 6(2). artificialintelligenceact.eu. https://artificialintelligenceact.eu/annex/3/ (S)
6. EU AI Act, Article 50: Transparency obligations for providers and deployers of certain AI systems. artificialintelligenceact.eu. https://artificialintelligenceact.eu/article/50/ (S)
7. EU AI Act, Article 6: Classification rules for high-risk AI systems. artificialintelligenceact.eu. https://artificialintelligenceact.eu/article/6/ (S)
8. EU AI Act, Article 25: Responsibilities along the AI value chain. artificialintelligenceact.eu. https://artificialintelligenceact.eu/article/25/ (S)
9. European Union AI Act: Innovate with AI while complying with the EU AI Act. Microsoft Trust Center. https://www.microsoft.com/en-us/trust-center/compliance/eu-ai-act (S)
10. Data, privacy, and security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy (S)
11. Microsoft Purview capabilities for Microsoft 365 Copilot and agents. Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
12. Compliance Manager regulations list (last updated March 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager-templates-list (S)
13. Audit logs for Copilot and AI applications. Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-copilot (S)
14. Manage audit log retention policies (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-log-retention-policies (S)
15. copilotAdminLimitedMode resource type (last updated August 8, 2025). Microsoft Learn, Microsoft Graph. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminlimitedmode (S)
16. Overview of Microsoft Agent 365 (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
17. EU AI Act, Article 5: Prohibited AI practices (consolidated text including the December 2, 2026 additions). artificialintelligenceact.eu. https://artificialintelligenceact.eu/article/5/ (S)
18. EU AI Act, Article 111 (transitional rules for systems already on the market), paragraph 2. artificialintelligenceact.eu. https://artificialintelligenceact.eu/article/111/ (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 15 "The EU AI Act". Video: vOOolVMhCPk "Microsoft Copilot & EU AI Act: How to Avoid 7% Revenue Fines" (English summary from data/video_seo). Flagged in the article: 7% applies only to prohibited practices [4]; high-risk timeline moved by the Digital Omnibus [1][2]; "compliance by design" overstated for deployer duties.
- No pre-written source article existed for this course. Facts researched on December 4, 2026. The WebFetch budget was shared and ran out several times; all cited pages were opened in this session.
- Boundaries: incident response (unit 17), human oversight patterns (unit 14), agent inventory and sprawl (unit 13), learning center (unit 10) and admin-center operating model (unit 16) are linked, not repeated. Compliance Manager setup details are in the admin course article `compliance-manager-records-management` (not linked to avoid cross-course duplication; can be added).
- Our classification and recommendation, not from a source: risk tier table examples, worked example (illustrative company), 90-day plan, advice to enable limited mode for EU users, one-year audit retention for high-risk agents.
- Open points: (a) Whether Article 5(1)(f) covers ad hoc prompts about mood in meetings is a legal question; article says so. (b) Graph API version for limited mode: the reference page opened is under the beta path; another course article cites a v1.0 endpoint. Article says "Microsoft Graph" only. (c) Whether AI templates count toward the three free premium regulations is not stated [12]. (d) Article 50 general application date August 2, 2026 taken from the artificialintelligenceact.eu article page [6]. (e) August 2, 2030 public-authority date from Orrick's summary only [1].
- Volatile: all AI Act dates; Agent 365 licensing; audit retention licensing; EU Data Boundary exception for Anthropic models.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summary of vOOolVMhCPk, the AI Act article texts on artificialintelligenceact.eu, two law firm summaries of Regulation (EU) 2026/1744, the Microsoft Trust Center and Microsoft Learn pages listed above.
- Internal links checked against repo data: course page and unit slugs from artikel-slugs.txt; entities eu-ai-act, data-protection-impact-assessment, compliance-manager, microsoft-purview-audit, mirko-peters in data/entities.json; episode URL from data/spreaker_urls.tsv.

### Round A: fact check 2026-12-04

- 2030 public-authority date: now cited to the Act itself, Article 111(2) [18] ("by 2 August 2030"), instead of Orrick's summary only. Open point (e) closed.
- Compliance Manager [12] reopened: A5/E5/G5 may choose "any three premium regulations"; the four AI templates are listed under premium regulations with no exclusion. Limits text corrected; open point (c) closed.
- Agent 365 facts [16] consistent with units 13, 14 and 16 (per-user licensing; E5 "works best" prerequisite).
- Still open: whether Article 5(1)(f) covers ad hoc mood prompts (legal question, stated in article); Graph API version for limited mode.
- Word count (`wc -w`, H1 to end of conclusion): 4584.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the intent; meta title annotation corrected (52, not 45 characters); description 152; 8 FAQs; course page 2x; prev (unit 14) and next (unit 16) links correct.
- Expert check: Article 6(4) registration duty for providers using the Article 6(3) exception still shown in the text on artificialintelligenceact.eu [7]; Orrick's Omnibus summary [1] lists no change to it. Kept as written.
- No content changes needed.
- Word count (`wc -w`, H1 to end of conclusion): 4584.
