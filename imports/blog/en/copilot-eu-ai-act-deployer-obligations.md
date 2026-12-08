---
title: "Copilot EU AI Act Compliance: What Deployers Must Do"
summary: "Copilot and the EU AI Act: as a deployer you own AI literacy, transparency and use-case risk. Fine tiers, current deadlines and Purview evidence to keep."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [eu-ai-act, copilot, copilot-governance, purview, microsoft-purview-audit, microsoft-trust-center]
video: vOOolVMhCPk
video_title: "Microsoft Copilot & EU AI Act: How to Avoid 7% Revenue Fines"
video_date: 2026-10-27
keypoints:
  - "Under the EU AI Act, an organization that uses Copilot is a deployer. Its duties depend on the use case, not on the tool."
  - "The 7% fine tier applies to prohibited AI practices. Breaches of most other obligations carry up to EUR 15 million or 3% of worldwide turnover."
  - "The prohibitions and AI literacy rules have applied since 2 February 2025, and the AI Omnibus has since simplified the literacy duty. Article 50 transparency rules have applied since 2 August 2026."
  - "After the AI Omnibus, rules for Annex III high-risk use cases such as CV screening apply from 2 December 2027."
  - "Microsoft states that Copilot prompts, responses and Graph data aren't used to train foundation LLMs."
  - "Copilot interactions are logged in the Purview unified audit log as part of Audit (Standard) when auditing is on."
faq:
  - q: "Is Microsoft 365 Copilot a high-risk AI system under the EU AI Act?"
    a: "Not by default. The Commission lists high-risk use cases such as AI for employment and CV sorting. Using Copilot to summarize meetings is not on that list. If you build a process where Copilot output drives decisions about recruitment or workers, check that use case against Annex III with your legal team."
  - q: "Does Microsoft's compliance cover my obligations as a deployer?"
    a: "No. Microsoft says it is committed to building products that comply with the EU AI Act. Deployer duties such as AI literacy, human oversight for high-risk uses and informing workers stay with your organization. Microsoft's tools help you produce the evidence, but you have to configure and use them."
  - q: "Does the EU Data Boundary mean Copilot data never leaves the EU?"
    a: "Microsoft says EU traffic stays within the EU Data Boundary. The same privacy article also notes that models provided by Anthropic as a subprocessor are currently excluded from the EU Data Boundary. Check which models your tenant allows before you describe residency in a DPIA."
  - q: "How long are Copilot audit records kept?"
    a: "Microsoft's Copilot audit article doesn't state a default period for Audit (Standard). It points to audit log retention policies to keep Copilot records as long as you need them. Set that period deliberately and write it into your AI policy."
---

Under the EU AI Act, an organization that uses Microsoft 365 Copilot is a deployer. Microsoft carries the provider duties. You own AI literacy, transparency where it applies and the risk of each use case. A Copilot meeting summary carries few duties. Copilot output that feeds hiring decisions can pull you into the high-risk rules.

This is not legal advice. It is a practical map for Microsoft 365 admins and compliance leads, based on the Commission's own pages and Microsoft's documentation as of December 2026. Have your legal team confirm anything that touches high-risk use.

## What does the EU AI Act require from Copilot deployers?

A deployer is the organization that uses an AI system under its own authority. The Act sorts AI by use, and Copilot can land in different categories depending on what you do with it.

The Commission defines four risk levels: unacceptable, high, transparency (often called limited) and minimal. The same tool can move between them:

| How you use Copilot | Likely category | What it means for you |
|---|---|---|
| Summarizing meetings, drafting emails | Minimal | AI literacy; no specific high-risk duties |
| Publishing AI-generated text to inform the public on matters of public interest | Transparency | Label it as AI-generated (Article 50) |
| Creating realistic synthetic images, audio or video of people | Transparency (deep fake) | Visibly disclose that content is generated or manipulated |
| Screening CVs, ranking candidates, evaluating workers | High-risk (employment use case) | Oversight, instructions for use, informing workers, logs |
| Harmful manipulation, social scoring, emotion recognition in the workplace | Prohibited | Not allowed |

My rule of thumb: classify the process, not the product. Write down every Copilot use case that touches decisions about people, and check those first.

## How high are EU AI Act fines for Copilot deployers?

The headline 7% figure applies to prohibited practices only. Most deployer mistakes fall into the lower 3% tier.

According to the Commission's AI Act FAQ, the fine tiers are:

- **Prohibited practices:** up to EUR 35 million or 7% of total worldwide annual turnover, whichever is higher.
- **Other requirements or obligations:** up to EUR 15 million or 3%.
- **Incorrect, incomplete or misleading information** to notified bodies and authorities: up to EUR 7.5 million or 1%.

For SMEs, the lower of the two amounts applies.

## Which EU AI Act deadlines apply in December 2026?

The prohibitions and AI literacy duties have applied since 2 February 2025. Transparency rules have applied since 2 August 2026. High-risk rules for Annex III use cases now start on 2 December 2027.

The later date comes from the AI Omnibus, which entered into force on 27 July 2026. It moved Annex III high-risk rules to 2 December 2027 and AI embedded in products (Annex I) to 2 August 2028. It also simplified the AI literacy requirement for companies, with the Commission and member states taking a stronger role in promoting literacy. A new prohibition on nudification apps applies from 2 December 2026.

| Date | What applies |
|---|---|
| 2 Feb 2025 | Prohibited practices, AI literacy |
| 2 Aug 2025 | Governance rules, obligations for general-purpose AI model providers |
| 2 Aug 2026 | General application, Article 50 transparency rules |
| 2 Dec 2026 | Prohibition of nudification apps (added by the AI Omnibus) |
| 2 Dec 2027 | High-risk rules for Annex III use cases (employment, for example) |
| 2 Aug 2028 | High-risk rules for AI in regulated products (Annex I) |

My recommendation: don't read the 2027 date as a reason to wait. Mapping use cases and setting up logging takes months, and the literacy and transparency duties already apply.

## What does Microsoft cover, and what stays with you?

Microsoft covers the platform. You cover configuration, use and evidence.

On the provider side, Microsoft's Trust Center says it is committed to building products that comply with the EU AI Act and is implementing the required generative AI disclosures, taking into account the Article 50 transparency guidelines. The Microsoft 365 Copilot privacy documentation adds facts you can reuse in a DPIA:

- Prompts, responses and data accessed through Microsoft Graph aren't used to train foundation LLMs.
- Copilot only surfaces organizational data the user has at least view permission for.
- EU traffic stays within the EU Data Boundary, but models provided by Anthropic as a subprocessor are currently excluded from it.

What stays with you as a deployer of a high-risk use case, according to the Commission: use the system according to its instructions, assign human oversight to a named person, keep input data relevant, inform affected workers and their representatives before workplace use, and inform people when the system helps make decisions about them. For residency details, see [Copilot data retention, residency and storage](https://www.m365.fm/community/u/mirko-p/blog/copilot-data-retention-residency-and-storage-explained/).

## How do you document Copilot use for the EU AI Act?

Use Microsoft Purview to turn controls into evidence: audit logs, retention policies and assessments.

1. **Audit.** Copilot interactions create audit records with the record type `CopilotInteraction`, including who interacted, when and where, and which files or sites Copilot accessed. They are part of Audit (Standard) if auditing is enabled. Search them in the Purview portal under **Audit**.
2. **Retention.** Purview retention policies automatically retain or delete user prompts and responses for AI apps. Set a period that matches your AI policy, and use audit log retention policies to keep Copilot audit records as long as you need them.
3. **Assessments.** Compliance Manager provides regulatory templates for AI regulations to assess and track requirements for generative AI apps.
4. **Data exposure.** Sensitivity labels limit what Copilot can return, and Data Security Posture Management (DSPM) in Purview shows where AI usage exposes sensitive data. See [Purview DSPM for AI](https://www.m365.fm/community/u/mirko-p/blog/purview-dspm-for-ai-secure-prompts-and-grounding-data/) for the setup.
5. **People.** Keep a record of role-based AI literacy training. HR and recruiting staff need different content than IT.

## Does Copilot instead of ChatGPT change your EU AI Act duties?

No. The Act judges your use case, not your vendor. The difference is how much evidence you can produce with existing tooling. Copilot inside Microsoft 365 inherits tenant permissions, Purview audit and retention. A standalone tool means you check contracts, logging and data handling yourself. The trade-offs beyond compliance are covered in [Microsoft Copilot vs ChatGPT Enterprise](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-vs-chatgpt-enterprise-how-to-decide/).

My recommendation: whichever tool you pick, keep one register of AI use cases, owners and risk class, and review it every time a team wires Copilot into a new process. More background on the regulation: [EU AI Act](https://www.m365.fm/entity/eu-ai-act/).

## Sources

- https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai
- https://digital-strategy.ec.europa.eu/en/faqs/navigating-ai-act
- https://digital-strategy.ec.europa.eu/en/news/ai-omnibus-enters-force
- https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024R1689
- https://www.microsoft.com/en-us/trust-center/compliance/eu-ai-act
- https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- https://learn.microsoft.com/en-us/purview/ai-microsoft-purview
- https://learn.microsoft.com/en-us/purview/audit-copilot
