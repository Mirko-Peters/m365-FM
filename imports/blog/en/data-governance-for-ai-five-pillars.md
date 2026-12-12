---
title: "Data Governance for AI: 5 Pillars to Fix Before You Automate"
summary: "Data governance for AI means owned, labeled data, one shared set of definitions, a named decision, room to challenge numbers and one person accountable."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [data-governance, semantic-model, content-endorsement, purview, human-in-the-loop, copilot-in-power-bi]
video: bZ1n0lYExto
video_title: "The 5 Pillars of Data Transformation   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Data governance for AI means every dataset an AI tool uses has a named owner, a written definition, sensitivity labels and agreed access rules."
  - "A semantic model is the shared layer where approved measures, relationships and business-friendly field names live, so reports and Copilot use the same logic."
  - "In Fabric and Power BI, only users specified by a Fabric administrator can certify items or label them as master data."
  - "Prep data for AI in Power BI offers AI data schemas, verified answers and AI instructions to reduce ambiguity in Copilot answers."
  - "Microsoft's responsible AI principles include Accountability: people should be accountable for AI systems."
  - "Rule of thumb: if one of the five pillars has no owner for a use case, pause the automation until it does."
faq:
  - q: "Do I need Microsoft Purview before I can govern data for Copilot?"
    a: "Not to start. The first steps are decisions: who owns a dataset, what a term means and who may read it. Purview then enforces them with sensitivity labels, DLP, audit and data governance features. For Fabric data, Microsoft now positions the OneLake catalog as the primary discovery and governance experience, with Purview as the security and compliance layer."
  - q: "What is the difference between promoted and certified in Fabric?"
    a: "Promoted means the item's creators think it is ready for sharing and reuse, and anyone with write permission can promote it. Certified means an organization-authorized reviewer confirmed the item meets your quality standards. Only users specified by a Fabric administrator can certify, and certification must be enabled by an admin first."
  - q: "How do I stop Copilot in Power BI from answering from an unapproved model?"
    a: "Mark the semantic models you trust as Approved for Copilot in the model settings in the Power BI service. A tenant setting (preview) can also limit standalone Copilot to items marked Approved for Copilot. Changes usually apply within an hour, or up to 24 hours for models with many reports."
  - q: "Which use case should I audit first?"
    a: "Pick one report or Copilot prompt that already drives a weekly decision, for example a revenue forecast or a churn list. A live decision brings real owners and real disagreements. A pilot with no decision attached will look fine on every check and teach you nothing."
---

Data governance for AI is the set of agreements that decide which data an AI tool may use, who owns it, what each business term means and who answers for the result. Before Copilot or any model touches business data, five things need an owner: trusted data, shared definitions, a named decision, a safe way to challenge numbers and human accountability.

AI does not clean up confusion; it moves it faster. If sales counts likely deals as revenue and finance counts signed contracts, Copilot answers with whichever version it finds first. I check each use case against these five pillars, in this order, before automation goes live.

## What does data governance for AI cover?

It covers the data and the human rules around it: ownership, meaning, access, quality and who makes the final call. Tools enforce the rules, but people have to write them first.

| Pillar | Question to answer | Microsoft feature that supports it | What no tool decides for you |
|---|---|---|---|
| 1. Data trust | Do we believe the numbers? | Purview sensitivity labels, DLP, audit, data quality | Who owns the dataset |
| 2. Shared meaning | Does everyone mean the same thing? | Power BI semantic model, endorsement, Prep data for AI | Which definition wins |
| 3. Decision clarity | What actually changes? | Reports and Copilot answers built on certified models | The decision and its trigger |
| 4. Safe challenge | Can people push back? | Lineage and audit to trace a number | Meeting habits and culture |
| 5. Ownership | Who makes the final call? | Approval steps, audit logs | The accountable person |

## How do you make data trustworthy before AI uses it?

Pick one dataset tied to a live decision, name a business owner (not only a technical contact), classify anything sensitive and decide who can read and change it. Then track a few quality checks: duplicates, missing fields, stale records and out-of-range values.

[Data governance](https://www.m365.fm/entity/data-governance/) in Microsoft Purview gives these roles names. Microsoft describes data owners as the people who register data assets, manage classifications and access, and ensure quality standards. Data stewards look after data quality, discovery, glossary terms, consistency and lineage. Purview's Unified Catalog adds governance domains, data products and built-in data quality experiences.

In Fabric, Microsoft Purview Information Protection lets you set sensitivity labels on all items, and DLP policies cover structured data such as lakehouses, warehouses and semantic models. All Fabric user activities land in the Purview audit log. If AI prompts and grounding data are your main worry, see [Purview DSPM for AI](https://www.m365.fm/community/u/mirko-p/blog/purview-dspm-for-ai-secure-prompts-and-grounding-data/).

My recommendation: govern the data behind one use case before the model touches it. Connecting every source first and governing after the first bad answer costs trust.

## Why do AI tools need a semantic layer?

A semantic layer is a shared business dictionary with approved calculations built in. Without it, three departments define "customer" three ways, and an AI assistant quietly switches meaning between answers.

In Microsoft terms, the [semantic model](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/) is that layer. It holds relationships, measures and field names once, so reports and Copilot reuse the same logic. Three practical steps:

1. **Write a plain glossary.** "Active customer" could mean an account with at least one paid transaction in the last 90 days. Pick one wording per term.
2. **Certify the measures people run the business on.** [Endorsement](https://www.m365.fm/entity/content-endorsement/) in Fabric has three levels. Promoted means the creators think an item is ready for reuse. Certified means an organization-authorized reviewer confirmed it meets your quality standards. Master data marks an item as a core, authoritative source such as a customer list. Only users a Fabric administrator specifies can certify or apply master data, and an admin must enable both first.
3. **Retire duplicate logic.** Compare old and shared formulas, find the rule that changes the number and keep the one that fits the business question.

Power BI adds an AI-specific step: **Prep data for AI** offers AI data schemas, verified answers and AI instructions so Copilot has less room to guess. Marking a model **Approved for Copilot** removes the friction treatment that standalone Copilot applies to answers from other models. Prep data for AI is in preview.

## How do you define the decision before building a report?

Write one sentence that names the decision, the owner, the timing and the action. Example: "Every Monday, the customer success lead decides which accounts get outreach within five business days, based on a defined risk score."

That sentence forces the real questions: what counts as high risk, who owns the score and what happens after an account crosses the line. If a measure cannot help the owner act, it stays out of the first version. BI and AI show patterns, but neither chooses which trade-off your business accepts.

My rule of thumb: replace "what else can we measure?" with "which decision can't we make every week?" That question gives the project a boundary.

## How do you make it safe to challenge AI output?

In each decision meeting, give one person the challenger role and rotate it. They ask what would prove the conclusion wrong and which source or customer group is missing.

A typical failure: an analyst sees that one customer segment barely appears in the data, but the launch date is fixed, so she stays quiet. Keep a short list of unresolved assumptions, such as "this source has a three-day delay", and phrase concerns about the evidence, not the person. Lineage and audit help here: a number you can trace is a number people dare to question.

## Who is accountable when an AI recommendation is wrong?

A named person, never the model. Microsoft's responsible AI principles include Accountability, stated as "people should be accountable for AI systems."

For every AI-supported process, name a decision owner who answers for the outcome. Show weak evidence or low confidence before anyone acts, and set escalation rules for large customers, protected groups, big budgets or unclear evidence. Log overrides too: what the model recommended, what the person decided and why.

[Human in the loop](https://www.m365.fm/entity/human-in-the-loop/) only works if the review happens while a choice still exists. A rubber stamp after the email is sent is not judgment.

## How do you audit one use case against the five pillars?

Take one report, Copilot prompt or Power Platform flow and fill in this table. If any row stays empty, pause the automation until it has an owner.

| Pillar | Fill in |
|---|---|
| 1. Data trust | Data owner, sensitivity label, who can read and change |
| 2. Shared meaning | Business definition and the certified model it lives in |
| 3. Decision clarity | The one-sentence decision: owner, timing, action |
| 4. Safe challenge | The challenger role and the list of open assumptions |
| 5. Ownership | The accountable person and the escalation rules |

## Sources

- https://learn.microsoft.com/en-au/purview/data-governance-overview
- https://learn.microsoft.com/en-us/fabric/governance/microsoft-purview-fabric
- https://techcommunity.microsoft.com/blog/analyticsonazure/from-purview-data-governance-to-the-fabric-onelake-catalog/4573422
- https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview
- https://learn.microsoft.com/power-bi/create-reports/copilot-prepare-data-ai
- https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-enable-power-bi
- https://www.microsoft.com/en-us/ai/principles-and-approach
