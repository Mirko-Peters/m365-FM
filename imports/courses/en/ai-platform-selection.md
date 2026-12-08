# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Platform Selection: Build or Buy Agents on Microsoft (55 characters) |
| Meta description | AI platform selection for leaders: use, buy or build agents with Microsoft 365, the Marketplace, Copilot Studio or Foundry, and how to buy with MACC. (149 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/ai-platform-selection/ |
| Main keyword | AI platform selection |
| Search intent | Commercial investigation: "We want an AI solution for a business problem. Do we use what Microsoft already ships, buy from a partner, or build, and on which platform? How do we buy it without a procurement mess?" Audience: business and IT leaders, CIOs, procurement and enterprise architects |
| Secondary keywords | build vs buy AI agents, Microsoft Marketplace AI agents, Copilot Studio or Microsoft Foundry for leaders, AI apps and agents Marketplace, MACC Marketplace purchase, Azure benefit eligible, private offer, private Azure Marketplace, AI vendor selection |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4309 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Cloud Adoption Framework AI agents technology plan build or buy" and "Microsoft Marketplace buy AI apps and agents MACC private offer". The results are Microsoft Learn pages (Cloud Adoption Framework, Marketplace customer documentation), partner blogs on Copilot Studio versus Foundry and vendor pages on AI procurement.

| Page | Strengths | Gaps |
|---|---|---|
| Cloud Adoption Framework, "Technology plan for AI agents" | clear order: SaaS agents first, then Foundry, Copilot Studio or infrastructure; one to two week experiments | does not treat Marketplace and partner solutions as a separate step; no buying process |
| Microsoft Marketplace customer documentation | pricing models, MACC, private offers, private Marketplace | not connected to the platform decision; written per topic |
| Partner blogs "Copilot Studio vs Azure AI Foundry" | detailed feature comparisons | often use the old name; ignore the buy option and procurement |
| AI procurement vendor pages | generic RFP advice | no Microsoft specifics |

**Gaps this article fills:** one decision path for leaders from "use what you own" through "buy from a partner" to "build", the commercial side of each option (licenses, consumption, MACC, private offers), a due diligence checklist for AI vendors, and two worked examples. Detailed platform engineering comparisons are left to builders; the AI landscape is in unit 1, the ROI method in unit 3, agent governance in unit 13.

---

# AI Platform Selection: How Leaders Decide Between Buying and Building AI on Microsoft

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Good AI platform selection starts with the cheapest option that solves the problem. First check the agents you already license in Microsoft 365, Dynamics 365 and other Microsoft products. Then look for a partner solution in the Microsoft Marketplace. Build only when neither fits, and then choose Copilot Studio for fast, low-code process work or Microsoft Foundry (formerly Azure AI Foundry) for deep integration and custom logic [1][3]. Buy through the Marketplace where you can, because eligible purchases count fully toward an Azure consumption commitment [6].

> **Key takeaways**
> - Microsoft's own adoption guidance asks one question first: "Does a SaaS agent meet your functional requirements?" If yes, adopt it [1].
> - The Microsoft Marketplace is one catalog of partner solutions with an AI apps and agents category, free trials, test drives and private offers [4].
> - Eligible Marketplace purchases bought through the Azure portal count 100 percent toward a Microsoft Azure Consumption Commitment (MACC); credit card purchases do not [6].
> - If you build, Copilot Studio suits process transformation with moderate customization; Microsoft Foundry suits strategic transformation with deep integration [1].
> - Copilot Studio is billed in Copilot Credits ($200 per pack of 25,000 per month, or pay-as-you-go), Foundry by Azure consumption; both cost more with more usage [2][3].
> - Test each candidate in a one to two week experiment before you commit [1].

> **About this unit:** This is unit 18 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers choosing AI platforms and buying solutions. The previous unit explains [AI incident response](https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/). The next unit is about [agents in Teams and their business case](https://www.m365.fm/learn/course/ai-transformation-leader/agents-in-teams-business-case/).

## Why platform selection is a leadership decision

Platform choice looks like an IT question. It is not. It decides three things that leaders own:

1. **Cost shape.** A license per user, a credit pack, a consumption meter or a partner subscription behave very differently when usage grows.
2. **Speed and skills.** A business team can build in a low-code tool within weeks. A pro-code platform needs developers and an operations owner for years.
3. **Risk and lock-in.** Every platform brings its own identity model, data path, audit trail and exit cost.

Most expensive mistakes in AI programs are not bad models. They are good teams building something that the company already owned, or buying a niche tool that nobody can govern, or picking a platform for one project that then becomes the default for everything.

The two videos of this unit cover both sides. The first compares Copilot Studio and "Azure AI Foundry" for retrieval, governance and scale, and suggests an explore, scale and govern model. The second explains how the Microsoft Marketplace works for buyers and partners. This article puts both into one decision path and updates what changed.

## The decision path: use, buy, build

Microsoft's Cloud Adoption Framework says: "If a SaaS agent satisfies your needs, adopt the prebuilt solution. If no SaaS agent fits the use case, you must build a custom agent" [1]. That page does not treat partner solutions as a separate step [1]. For leaders, it helps to split the path into three levels.

| Level | Question | Typical options | Main cost |
|---|---|---|---|
| 1. Use | Does something we already license solve it? | Microsoft 365 Copilot agents such as Researcher, in-product agents in Dynamics 365, Fabric, Security Copilot, GitHub Copilot [1] | licenses you already pay, plus adoption effort |
| 2. Buy | Does a partner sell a solution that fits? | Microsoft Marketplace AI apps and agents, SaaS offers, consulting offers [4] | subscription or usage, plus integration |
| 3. Build | Is the process unique or strategic enough to build? | Copilot Studio (SaaS, low-code), Microsoft Foundry (PaaS), GPUs and containers (IaaS) [1] | build team, consumption, operations |

The order matters because cost and risk grow from level to level. Use what you own, buy what is common, build what is yours.

### Level 1: use what you already license

Before any new purchase, list what your current licenses include. The Cloud Adoption Framework names Microsoft 365 Copilot agents (App Builder, Workflows agent, Researcher) for task automation and information synthesis, and in-product agents in GitHub Copilot, Fabric data agents, Azure Copilot, Dynamics 365 and Security Copilot for domain needs [1]. It recommends the Agent Success Kit to structure deployment and governance [1].

A Microsoft 365 Copilot license costs $30 per user per month, paid yearly, and includes access to Copilot Chat and the standard harness in Copilot Studio, so licensed users can build and use internal agents within Microsoft 365 at no extra cost [2]. Many "we need an AI tool for X" requests end here. Unit 2 explains the [layers of Microsoft's Copilot offer](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-copilot-roadmap-for-leaders/) in more depth.

Questions for level 1:

- Does a Microsoft agent cover at least 70 percent of the need?
- Is the remaining gap a must-have or a nice-to-have?
- Are the people who need it licensed, or would we license more users?

If you stop here, you have no new vendor, no new contract and no new platform to govern.

### Level 2: buy from a partner

When Microsoft's own agents do not fit, a partner may already have solved the problem for your industry: claims intake for insurers, contract review for legal teams, quality inspection for manufacturers. The Microsoft Marketplace is Microsoft's catalog for these offers.

Buying makes sense when:

- the process is common across companies, so there is no competitive edge in building it;
- the partner brings domain knowledge, such as industry rules or trained models, that you do not have;
- you need results this quarter and do not have a build team;
- the partner takes over operations and updates.

Buying is risky when the solution needs deep access to your data, when the partner is small and the process is critical, or when the solution runs outside your tenant and your compliance team cannot see into it. The due diligence checklist later in this article covers these points.

### Level 3: build

Build when the process is unique, when it creates a real advantage, or when no product handles your data and rules. Then the platform question becomes concrete. The Cloud Adoption Framework lists three options [1]:

| Option | Approach | Best for (Microsoft's words) |
|---|---|---|
| Microsoft Copilot Studio | low-code or no-code, SaaS | "Process transformation; fast development with SaaS security" |
| Microsoft Foundry | pro-code and low or no-code, PaaS | "Strategic transformation; deep integration and custom logic" |
| GPUs and containers | pro-code, PaaS or IaaS | "Compliance-sensitive or highly customized workloads" |

For most organizations, the real choice is between Copilot Studio and Foundry. The next section gives the leader's view of that choice.

## Copilot Studio or Microsoft Foundry: the leader's view

First, the name. What the first video calls Azure AI Foundry is now Microsoft Foundry. Microsoft's brand history lists Azure AI Studio and Azure AI Foundry as previous names, and Azure AI Services are now called Foundry Tools [3].

### What each platform is

**Copilot Studio** enables business teams "to deploy agents quickly with moderate customization" [1]. It offers prebuilt connectors, retrieval and task agents, Azure AI Search integration and built-in responsible AI features, and a 60-day free trial is available [1]. Admins govern it with data policies in the Power Platform admin center, covering authentication, knowledge sources, connectors, HTTP requests, channels and triggers [8]. Maker audit logs land in Microsoft Purview [8].

**Microsoft Foundry** is "a trusted platform that empowers developers to build AI agents, models, and apps" [3]. It gives access to more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta and others, the Foundry Agent Service for prompt agents and hosted agents that run your own code, tracing, evaluations and monitoring, and governance through Microsoft Entra identity, role-based access control, content filters, network isolation and Azure Policy [3]. You do not manage virtual machines or Kubernetes [1].

### The questions that decide

Leaders do not need to compare features line by line. Five questions usually decide:

| Question | Points to Copilot Studio | Points to Foundry |
|---|---|---|
| Who builds and owns it? | business makers with IT support | a development team with Azure operations |
| How custom is the logic? | standard flows, connectors, knowledge | custom code, multi-agent workflows, special models |
| Where do users work? | Microsoft 365, Teams, Copilot | any app, including your own products and websites |
| What control do we need? | admin policies and environment rules are enough | network isolation, model choice, deep evaluation [3] |
| How fast do we need value? | weeks | months, with more control later |

The first video's explore, scale and govern model is a good way to use this table over time. Explore in Copilot Studio, where results come quickly. Scale what works. Move parts to Foundry when governance, control or scale needs grow. Microsoft's guidance supports the same habit from the other side: "If a low-code solution meets functional and security requirements, proceed with that option. If not, shift to pro-code or adjust scope" [1].

### What the first video gets right, and what to update

The video's core points hold. An agent without retrieval invents answers. Retrieval must respect the user's permissions. Copilot Studio is fast and connector-rich. Foundry gives control, model operations and audit trails. Hybrid use is common.

Update these points:

- **The name** is Microsoft Foundry, not Azure AI Foundry [3].
- **"Over 1,000 connectors"** was not rechecked for this article. Ask your team for the connectors your use case needs, not the total count.
- **"Hidden model controls" in Copilot Studio** describes the state at recording. Model options in Copilot Studio change often; check them in your tenant before you treat this as a blocker.
- **Consumption costs** remain the hidden pitfall the video names. Neither platform has a flat price for an agent with unknown usage [2][3].

## The cost side of each option

Leaders need cost shapes, not exact prices. Prices below are list prices as of December 2026.

| Option | How you pay | What grows the bill |
|---|---|---|
| Microsoft 365 Copilot | $30 per user per month, paid yearly [2] | more licensed users |
| Copilot Studio | Copilot Credit pack at $200 per pack per month for 25,000 credits, or pay-as-you-go billed for credits used; up to 20 percent savings with prepaid Copilot Credit Commit Units [2] | more conversations, more actions, autonomous runs |
| Microsoft Foundry | Azure consumption for models, tools and compute [3] | more tokens, more tool calls, hosted compute |
| Marketplace partner solution | free, bring your own license, pay as you go, or custom pricing via private offer [5] | the partner's model: seats, usage or flat fee |

Three practical rules:

1. **Price three real scenarios.** A short, a typical and a long conversation or process run. Multiply by expected monthly volume. Do this for each option.
2. **Add people costs.** Foundry needs developers and an Azure owner. Copilot Studio needs makers and a Power Platform admin. A partner solution needs an integration owner and a vendor manager.
3. **Set budgets before launch.** Consumption meters do not stop on their own. Unit 3 shows how to [build an honest business case for Copilot](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/); use the same method for agents.

## How the Microsoft Marketplace works for buyers

The second video describes two storefronts, Azure Marketplace for technical buyers and AppSource for business users. Microsoft now describes the Microsoft Marketplace as "a single web destination for customers to find, try, and buy the right cloud solutions and AI agents", with one catalog of partner offerings [4]. Treat the two-storefront picture in the video as the older model.

### Where to find solutions

- **marketplace.microsoft.com** shows the full catalog, including SaaS, business applications and AI agents. You can browse without signing in [4].
- **The Azure portal** lets IT deploy Azure-based solutions through "Create a resource" [4].
- **In-product discovery** puts solutions where people work: Microsoft 365, Teams, Power BI visuals, Dynamics 365 and more [4].

The **AI apps and agents** category offers "pre-built agents and AI applications from industry-leading Microsoft partners", including Microsoft 365 Copilot agents to find and try [4].

### The buying flow

Microsoft describes five steps: browse, discover with filters, evaluate with free trials and test drives, purchase with your preferred payment method, deploy with guided experiences [4]. Payment options are credit card, invoicing or MACC credits [4].

Four pricing models exist [5]:

| Model | What it means |
|---|---|
| Free | no software cost |
| Bring your own license (BYOL) | you pay the vendor directly for licenses; Azure infrastructure costs appear on your Microsoft invoice |
| Pay as you go | Microsoft bills you directly on a consolidated invoice |
| Custom pricing | through a private offer with negotiated price and terms |

You receive one consolidated monthly invoice from Microsoft with Azure charges and Marketplace purchases itemized. Under an Enterprise Agreement, separate invoices for individual Marketplace purchases are not possible [5].

### MACC: the commercial lever

Many large companies have a Microsoft Azure Consumption Commitment, "a contractual commitment to consume a certain amount of Azure over a certain amount of time" [5]. For Azure benefit eligible offers bought through the Marketplace, "100% of the pretax purchase amount also contributes toward your commitment" [6].

The conditions matter, so share them with procurement [6]:

- The offer shows the "Azure benefit eligible" badge.
- The purchase is made in the Azure portal with "Get it in Azure portal", using an Azure subscription tied to your organization's agreement.
- "Purchases made directly on Microsoft Marketplace via credit card do not contribute to your MACC."
- Purchases using Azure prepayment are not eligible, and exclusions may apply to older agreements.
- The benefit applies only to licenses used exclusively in Azure, not hybrid or on-premises.

For a company with an unused commitment at the end of its term, an eligible AI solution bought this way can turn shortfall risk into a useful purchase. Ask your Microsoft account team how your commitment stands before you sign directly with a vendor.

### Private offers and the standard contract

Private offers provide customized terms, negotiated pricing, proof-of-concept prototypes and tailored solutions [5]. A standard contract can be reviewed by legal once; agreements are between you and the vendor, and "Microsoft isn't a party to these contracts" [5]. That last point is important: buying through the Marketplace simplifies billing and contracting, but the vendor, not Microsoft, is responsible for the solution.

### Governance for purchases

A private Marketplace lets you curate approved solutions [5]. Use it so that teams can buy quickly from a list that security and procurement have already checked. Microsoft Cost Management tracks Marketplace spend [5].

One limit: the Marketplace in the Azure portal "currently doesn't integrate with enterprise procurement or workflow systems" [5]. Your purchase approval process must stay in your own tools.

Once a partner agent is in the tenant, it lands in the agent registry in the Microsoft 365 admin center. Admins install it for all or selected users and must grant admin consent for its permissions [7]. They can block, uninstall or delete it later [7]. Unit 13 explains how to keep that inventory from growing into [agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/).

## Due diligence for AI vendors

A Marketplace listing is not a security review. Before you buy an AI solution, ask the vendor these questions in writing.

**Data**

- [ ] Where is our data processed and stored, and does it leave our tenant?
- [ ] Is our data used to train or improve models, theirs or a third party's?
- [ ] Which Microsoft 365 permissions does the solution request, and why each one? Admin consent is required at install [7].
- [ ] Does it respect the user's permissions when it retrieves content?
- [ ] Which AI models does it use, who hosts them, and under which data terms? A model from another provider can come with different terms than the Microsoft service around it.

**Security and compliance**

- [ ] Which identity does the solution use, and can we disable it?
- [ ] Do its activities appear in our audit logs, or only in the vendor's?
- [ ] Which certifications and audit reports can the vendor share?
- [ ] How does the vendor handle AI incidents, and how fast do they inform us? See [unit 17](https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/).

**Commercials and exit**

- [ ] Is the offer Azure benefit eligible, and does a private offer make sense [5][6]?
- [ ] How does the price grow with usage?
- [ ] Can we export our data and configuration if we leave?
- [ ] What happens if the vendor is acquired or stops the product?

**Fit**

- [ ] Did we test it with a free trial or test drive on our own data [4]?
- [ ] Who in our company owns it after go-live?

If a vendor cannot answer the data questions clearly, do not buy, however good the demo is.

## Validate with a time-boxed experiment

Microsoft recommends short prototypes and says: "Allocate one to two weeks per option" [1]. Evaluate development speed, functional coverage and integration complexity [1]. For leaders, the experiment should answer a business question, not a technical one.

A simple experiment plan:

1. **Define success in one sentence.** For example: "Cut first-response time for claims emails by 30 percent without more errors."
2. **Pick two or three candidates.** For example: a Microsoft in-product agent, one Marketplace solution, and a Copilot Studio prototype.
3. **Use the same test set.** Twenty real cases, anonymized if needed, for all candidates.
4. **Score the same criteria.** Quality, speed, effort to integrate, governance fit, cost at expected volume.
5. **Decide and document.** Record why the winner won and what would trigger a review.

Microsoft also advises using prototypes to decide whether one agent is enough or several specialized agents are needed, and to "avoid unnecessary complexity" [1].

## Worked example 1: claims intake for an insurer (illustrative)

**Need.** A mid-sized insurer receives 3,000 claim emails a month. Staff spend hours reading, classifying and keying data.

**Level 1.** The insurer runs Dynamics 365 Customer Service. Its in-product agents can create cases from emails, which covers intake and field filling. Coverage: about 60 percent of the need. The gap is reading damage photos and expert reports.

**Level 2.** The team finds two partner solutions in the Marketplace AI apps and agents category that specialize in insurance documents. One is Azure benefit eligible. Both offer free trials [4].

**Level 3.** A Copilot Studio prototype could read documents, but rules for damage assessment would take months to build.

**Experiment.** Two weeks, 20 historical claims, three candidates: the in-product agent alone, the in-product agent plus partner A, the in-product agent plus partner B.

**Decision.** In-product agent plus partner A. Reasons: best extraction quality on photos and reports, data processed in the insurer's Azure region, Azure benefit eligible, so the purchase counts toward the insurer's MACC when bought in the Azure portal [6]. Procurement negotiates a private offer for a three-year term [5]. The agent is installed for the claims team only, through the admin center [7].

**What they did not do.** Build a document AI from scratch in Foundry. It would have been possible, but not better than the partner for a common problem.

## Worked example 2: a pricing advisor for a manufacturer (illustrative)

**Need.** Sales reps need price recommendations that combine ERP margins, competitor data and contract rules unique to the company.

**Level 1.** Microsoft 365 Copilot with Researcher can summarize documents but does not know the pricing rules. Coverage: low.

**Level 2.** Marketplace pricing tools exist but use generic models and cannot apply the company's contract rules. Coverage: medium, with heavy customization.

**Level 3.** The pricing logic is a competitive advantage. The team runs two one-week prototypes. A Copilot Studio agent with ERP connectors handles simple quotes well. Complex quotes need custom calculation code, model evaluation and strict network isolation for margin data.

**Decision.** Hybrid. The rep-facing agent in Teams is built in Copilot Studio for speed. The pricing engine runs in Microsoft Foundry, with network isolation and evaluations [3]. Copilot Studio handles the conversation; Foundry handles the calculation. Costs: Copilot Credits for the conversation layer [2], Azure consumption for the engine [3]. A budget alert is set on both.

**Why it works.** Each part sits on the platform that fits its job, which is the explore, scale and govern model from the first video in practice.

## Common mistakes

- **Building before checking licenses.** Teams build an agent that Microsoft 365 Copilot or Dynamics 365 already provides.
- **Choosing the platform first.** The use case and data decide the platform, not the other way round.
- **One platform for everything.** A standard for "all AI" forces simple cases into pro-code or complex cases into low-code.
- **Buying with a credit card.** It is fast, but it does not count toward MACC [6] and bypasses procurement.
- **Trusting the listing.** Marketplace presence does not replace your own security review. Microsoft is not a party to the vendor contract [5].
- **Ignoring run costs.** Consumption meters grow with success. Set budgets and alerts.
- **No exit plan.** Without data export and configuration export, switching later costs more than building.
- **No owner.** Bought or built, every agent needs a named business owner.

## Limits and licensing as of December 2026

- **Microsoft 365 Copilot** costs $30 per user per month, paid yearly, and includes Copilot Chat and the standard harness in Copilot Studio [2]. Check current promotions, for example for Copilot Business, with your reseller.
- **Copilot Studio** credit packs cost $200 per pack per month for 25,000 Copilot Credits; pay-as-you-go needs no up-front commitment; commit units save up to 20 percent [2]. The pricing page does not list a per-credit pay-as-you-go rate [2].
- **Microsoft Foundry** pricing is consumption based; the Foundry overview page does not list prices [3]. Use the Azure pricing calculator.
- **MACC benefit** applies only to Azure benefit eligible offers bought in the Azure portal with a subscription tied to your agreement, and only for licenses used in Azure [6].
- **Marketplace** purchases do not integrate with your procurement workflow system [5].
- **Marketplace documentation dates.** The Marketplace customer pages cited here were last updated in September 2025 [4][5][6]. The overall model is stable, but check details before signing.

## FAQ

### Should we build or buy AI agents?

Use what you already license first, buy when a partner solves a common problem well, and build only when the process is unique or strategic. Microsoft's guidance: if a SaaS agent satisfies your needs, adopt it [1].

### Is Copilot Studio or Microsoft Foundry better for my company?

Neither is better in general. Copilot Studio suits process transformation with business makers and moderate customization. Foundry suits strategic projects that need deep integration, custom logic, model choice or network isolation [1][3]. Many companies use both.

### What is the Microsoft Marketplace?

It is Microsoft's single catalog of partner solutions, including an AI apps and agents category, with free trials, test drives, private offers and payment by card, invoice or MACC [4].

### Do Marketplace purchases count toward our Azure commitment?

Yes, for Azure benefit eligible offers bought through the Azure portal with a subscription tied to your agreement: 100 percent of the pretax amount counts. Credit card purchases on the Marketplace website do not count [6].

### How long should an AI platform evaluation take?

Microsoft recommends one to two weeks per option, measuring development speed, functional coverage and integration complexity [1].

### What should we ask an AI vendor before buying?

Ask where your data is processed and stored, whether it trains models, which Microsoft 365 permissions the solution needs, which identity it uses and whether you can disable it, whether its activity reaches your audit logs, how price grows with usage, and how you get your data out if you leave [7].

### Is Azure AI Foundry the same as Microsoft Foundry?

Yes. Microsoft renamed Azure AI Foundry to Microsoft Foundry, and Azure AI Services are now Foundry Tools [3].

## Conclusion and next steps

AI platform selection is less about technology than about discipline. Use what you own, buy what is common, build what makes you different. When you build, let the use case pick Copilot Studio or Foundry. When you buy, use the Marketplace to simplify contracts and billing, count eligible purchases toward your Azure commitment, and still do your own due diligence.

Your next steps:

1. Make a list of the AI capabilities your current Microsoft licenses already include.
2. Ask procurement whether you have a MACC and how much of it is still open.
3. Set up a private Marketplace with an initial list of approved AI solutions.
4. Add the vendor due diligence checklist to your purchase process.
5. For the next AI request, run a two-week experiment with one "use", one "buy" and one "build" candidate.

The next unit looks at a place where many of these solutions end up: [agents in Teams, their value and their risks](https://www.m365.fm/learn/course/ai-transformation-leader/agents-in-teams-business-case/). For the bigger picture of Microsoft's AI offer, revisit [unit 1 on the Microsoft AI landscape](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-ai-strategy/). All units and the final test are on the [AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Dates are the "last updated" dates shown on the pages.

1. AI agent adoption strategy: technology plan for AI agents (Cloud Adoption Framework; last updated December 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/technology-solutions-plan-strategy (S)
2. Microsoft Copilot Studio pricing. Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio (S)
3. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
4. Microsoft Marketplace overview (last updated September 2, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/marketplace/marketplace-overview (S)
5. Microsoft Marketplace and enterprise procurement overview (last updated September 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/marketplace/procurement-overview (S)
6. Azure Consumption Commitment Benefit (last updated September 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/marketplace/azure-consumption-commitment-benefit (S)
7. Governance and lifecycle actions for agents available in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-actions?view=o365-worldwide (S)
8. Security and governance, Microsoft Copilot Studio (last updated November 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance (S)

# Editorial notes

- Facts to recheck before publishing: Copilot Studio and Microsoft 365 Copilot list prices [2]; MACC conditions [6]; the Copilot Business discount reportedly ends December 31, 2026; not verified on a Microsoft page in this session, so the article only says to check current promotions.
- Microsoft 365 App Compliance Program (publisher verification, attestation, certification) and the Microsoft 365 Copilot agent store page were found but could not be opened (web fetch budget exhausted); the due diligence checklist therefore asks for "certifications and audit reports" without naming the program. Add it after verification.
- The Marketplace customer pages are dated September 2025; no newer Microsoft page was opened.
- Video flags: video 1 (EA5sfnHAF7E) uses "Azure AI Foundry" (now Microsoft Foundry [3]); its "over 1,000 connectors" and "hidden model controls" statements were not rechecked and are flagged in the text. Video 2 (DqUQmIRscQs) describes two storefronts (Azure Marketplace and AppSource); Microsoft now describes one catalog [4]. Its Omdia figures and the "co-sell requirement from 2026" for partners were not verified and are not repeated.
- Overlap check: a separate engineering article in another course compares Copilot Studio and Foundry in depth (harnesses, billing rates). It is not live yet and not linked; this article stays at the leader level and adds the use, buy, build path and Marketplace buying.

## Review log

### Round 1: draft 2026-12-04

- Written without a pre-written source article, from Microsoft Learn research and the English video summaries.
- Opened today: [1] to [8].
- Word count (`wc -w`, H1 to end of conclusion): 4214.
- Internal links: course page (3x), unit 17 (previous, 2x), unit 19 (next, 2x), units 1, 2, 3, 13; author entity.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Reopened today: [2] (Copilot Studio pricing: $200 per 25,000-credit pack per month, up to 20 percent savings with Copilot Credit Commit Units, $30 Microsoft 365 Copilot with Copilot Chat and the standard harness, standalone plan for outside channels; no per-credit pay-as-you-go rate and no Copilot Business promotion on the page). All statements match.
- Copilot Business discount end date (December 31, 2026): not on [2]; a Microsoft partner blog appeared in search but could not be opened (fetch budget exhausted). Article keeps "check current promotions with your reseller"; no date stated.
- Marketplace pages [4][5][6] not reopened (budget); their September 2025 dates are already disclosed in the limits section. No newer Microsoft page was found.
- Not reopened: [1], [3], [7], [8]. Consistent with units 17, 19 and 20 on prices, block scope and pay-as-you-go wording.
- No text changes; word count unchanged at 4214.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "AI platform selection" (use, buy, build); keyword in H1, intro and H2. Meta title 55; description rewritten to lead with the keyword (149 characters). Prev (unit 17) and next (unit 19) links correct; course page 3x.
- Expert: due diligence checklist now asks which AI models a vendor uses, who hosts them and under which data terms.
- FAQ: added "What should we ask an AI vendor before buying?" (7 questions).
- No fluff found to cut; no overlap with units 17 and 19 beyond cross-links.
- Word count (`wc -w`, H1 to end of conclusion): 4309.
