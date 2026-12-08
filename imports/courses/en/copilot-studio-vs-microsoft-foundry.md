# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio vs Microsoft Foundry: Which to Choose (52 characters) |
| Meta description | Copilot Studio or Microsoft Foundry for your enterprise agent? Harnesses, costs, control, hybrid patterns and a decision table, as of December 2026. (148 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/ |
| Main keyword | Copilot Studio vs Microsoft Foundry |
| Search intent | Commercial investigation and architecture decision: developers, architects and IT leads want to know which platform to build an enterprise agent on, what each costs, where the limits are and how to combine both |
| Secondary keywords | Copilot Studio or Azure AI Foundry, Foundry Agent Service vs Copilot Studio, Copilot Studio harness, Microsoft Copilot harness, Copilot Credits cost, Foundry Agent Service pricing, connect Foundry agent to Copilot Studio, Foundry IQ Copilot Studio, low-code vs pro-code agents, enterprise agent architecture |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4414 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot Studio or Microsoft Foundry agents decision". The results are a mix of Microsoft pages and partner blogs.

| Page | What it covers | Gaps |
|---|---|---|
| Microsoft Cloud Adoption Framework, "Technology plan for AI agents" (December 2025) | SaaS first, then Foundry (PaaS) vs Copilot Studio (SaaS) vs GPUs and containers; one to two week experiments | Written before the Copilot Studio harnesses; no costs, no hybrid steps |
| Microsoft Learn training, "Compare AI agent solutions" | Adopt, extend, build table | Still says "Azure AI Foundry"; no per-platform detail |
| Microsoft Inside Track, "Start light, scale intentionally" (August 2026) | Pick the lightest architecture that fits | No tables, no prices, no limits |
| Partner blogs (PnP, dev.to, consultancies) | Opinionated decision trees | Many still use 2025 names and miss harnesses, Copilot Credit rules and the preview Foundry agent connection |

**Gaps this article fills:** the December 2026 state of both platforms in one place: the three Copilot Studio harnesses and what they mean for the choice, both cost models side by side, the three ways to combine the platforms (Foundry agents, Foundry models and Foundry IQ inside Copilot Studio) with their current limits, a decision table, a time-boxed bake-off procedure and two worked examples. Building agents in Foundry and in the Microsoft 365 Agents Toolkit is covered in units 3 and 13 of this course.

---

# Copilot Studio vs Microsoft Foundry: How to Pick the Platform for an Enterprise Agent

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Choose Copilot Studio when the agent serves Microsoft 365 users, relies on connectors, approvals and channels, and a SaaS service with moderate customization is enough. Choose Microsoft Foundry when you need your own model choice, your own code and runtime, network isolation or deep integration [1][14]. Before either, check whether a ready-made Microsoft agent already does the job [1]. Many enterprise agents end up hybrid: Copilot Studio as the front door, Foundry agents, models or knowledge bases behind it [10][11][12].

> **Key takeaways**
> - Microsoft's decision tree starts with "Does a SaaS agent meet your functional requirements?" Only if not do you pick a build platform [1].
> - Copilot Studio is SaaS, Foundry is PaaS. Foundry "consolidates runtime, orchestration, and integration into a managed environment" without VM or Kubernetes management [1].
> - Copilot Studio now runs agents on three harnesses: Microsoft Copilot, Customer Conversation and standard. "The harness you use affects the billing, features, and capabilities" [4].
> - Costs differ in kind. Copilot Studio bills Copilot Credits per action ($200 per pack of 25,000 credits per month) [8][9]. Foundry prompt agents carry "no additional charge"; you pay for model tokens, tools and hosted agent compute [7].
> - Connecting a Foundry agent to Copilot Studio is in preview as of December 2026 and needs the Activity protocol endpoint, which you can only enable by API or SDK [10].
> - Microsoft recommends one to two week experiments per option before you commit [1].

> **About this unit:** This is unit 16 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm for developers and architects, with a final test and a certificate from M365.FM. This unit helps you pick the right platform and architecture for an enterprise agent. The previous unit covers [AI-ready content and context engineering](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-ready-content/). The next unit covers [enterprise AI with Power Platform](https://www.m365.fm/learn/course/ai-agent-engineering-professional/power-platform-ai-enterprise-architecture/).

## The question before the question

"Copilot Studio or Foundry?" is often the second question. The first is whether you need to build anything.

Microsoft's Cloud Adoption Framework puts it at the top of its decision tree: "Does a SaaS agent meet your functional requirements?" If yes, "adopt the prebuilt solution. If no SaaS agent fits the use case, you must build a custom agent" [1]. SaaS agents include Microsoft 365 Copilot agents such as Researcher, and in-product agents in GitHub, Fabric, Dynamics 365 and Security Copilot [1]. They "provide rapid value for standard business functions but offer limited customization" [1].

Microsoft's training material frames the same idea as adopt, extend or build [2]:

| Path | What it means | Who builds it |
|---|---|---|
| Adopt | Use Microsoft 365 Copilot, Copilot Chat and out-of-the-box agents | Business users |
| Extend | Declarative agents and Copilot connectors inside Microsoft 365 Copilot | Low-code makers and IT pros |
| Build | Fully custom agents with Copilot Studio, Foundry, the Microsoft 365 Agents SDK and related services | Makers, pro-code developers, architects |

This unit is about the build path. Extension types are covered in unit 12, [ways to extend Microsoft 365 Copilot](https://www.m365.fm/learn/course/ai-agent-engineering-professional/extend-microsoft-365-copilot/).

Microsoft's own internal guidance has a simple rule: "Select the lightest architecture that fits your user experience, data needs, action model, and governance requirements" [14]. Keep that sentence in mind. Most bad platform decisions are overbuilt, not underbuilt.

## What each platform is in December 2026

Both platforms changed names and shape in 2026. If your notes still say "Azure AI Foundry" or "Copilot Studio topics only", update them.

### Copilot Studio: SaaS with three harnesses

Copilot Studio is Microsoft's SaaS platform for agents. The Cloud Adoption Framework describes it as a platform where business teams "deploy agents quickly with moderate customization", with prebuilt connectors, built-in responsible AI and SaaS security [1].

The biggest change is the harness. Microsoft defines it as "a runtime that exists between the two" (your design and the model): "it determines when to call the model, what components to send it, interprets what comes back, and calls the right tools" [3]. There are three [3][4]:

| Harness | Best for | Billing [4] |
|---|---|---|
| Microsoft Copilot harness | Reasoning-heavy, multistep processes; creates and edits Word, Excel, PowerPoint and PDF files; skills and memory; runs tasks in a sandbox | Copilot Credits |
| Customer Conversation harness | Customer-facing voice and chat with sub-agents and escalation to humans | Copilot Credits |
| Standard harness | Rule-based, structured, repeatable conversations such as help desks | Copilot Studio capacity model |

Microsoft's guidance on choosing between standard and Microsoft Copilot harness is practical: choose the standard harness "when the work is relatively short and bounded", and the Microsoft Copilot harness when the task is "long-running, coordination-heavy, reasoning-intensive" [5]. "Reasoning models and some emerging agentic capabilities are available only through the Microsoft Copilot harness" [5]. And a warning worth repeating: "a more capable harness can overwork a simple problem, increasing Copilot Credit consumption and latency" [5].

All harnesses support generative AI, knowledge and actions, and agents can connect to business systems through connectors, REST APIs and MCP servers [4]. Unit 2 explains [what an agent harness is](https://www.m365.fm/learn/course/ai-agent-engineering-professional/what-is-an-agent-harness/) in general.

### Microsoft Foundry: PaaS for agents, models and tools

Microsoft Foundry is the new name of Azure AI Foundry. Microsoft describes it as a platform that "unifies agents, models, and tools under a single management grouping with built-in enterprise-readiness capabilities including tracing, monitoring, evaluations, and customizable enterprise setup configurations" [6]. Key parts [6]:

- **Foundry Agent Service:** declarative prompt agents in the portal or SDK, and hosted agents that run your own code, for example with Microsoft Agent Framework, LangGraph or Semantic Kernel.
- **Models:** "more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta, and others."
- **Tools, memory and retrieval** through a Foundry Toolbox. Knowledge bases come from Foundry IQ, the new name for Azure AI Search [12].
- **Control plane:** Entra identity, RBAC, content filters, network isolation and Azure Policy.
- **One Foundry resource with projects** instead of the old hub, Azure OpenAI and AI Services split.

Foundry comes in two setups. The basic setup is for prototyping and "lacks network isolation". The standard setup supports private networking for confidential workloads [1]. Units 1 and 3 cover [Foundry and Azure OpenAI](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-foundry-azure-openai/) and the [Foundry Agent Service](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/) in depth.

## Side by side

| Dimension | Copilot Studio | Microsoft Foundry |
|---|---|---|
| Service model | SaaS [1] | PaaS [1] |
| Builders | Makers and developers in a web designer | Developers in portal, SDK and code |
| Runtime | Microsoft-managed harness you choose [3] | Prompt agents managed by Foundry; hosted agents run your container [6][7] |
| Models | Microsoft-managed models plus external models (Anthropic, Mistral, xAI) if admins allow them [13]; Foundry models in prompts [11] | Catalog of more than 10,000 models [6] |
| Knowledge | Built-in knowledge sources, the orchestrator picks which to search | Foundry IQ knowledge bases with agentic retrieval and permission trimming [12] |
| Tools | Power Platform connectors, agent flows, REST, MCP [4] | Built-in tools such as file search, code interpreter and web search, Logic Apps connectors, your own code [6][7] |
| Channels | Teams and Microsoft 365, web, phone (Customer Conversation harness) and more [3][4] | Your app, or publish to Microsoft 365 Copilot and Teams (see unit 13) |
| Governance | Data policies in Power Platform admin center; Publish blocked on violation [15] | Azure RBAC, Azure Policy, content filters, network isolation [6] |
| Network isolation | SaaS; runs in Microsoft's service, not in your network | Standard setup with private networking [1] |
| Evaluation and tracing | Built-in testing and analytics | Tracing, evaluations, monitoring dashboards (preview) [6] |
| Billing | Copilot Credits or capacity model by harness [4][8] | Azure consumption: tokens, tools, hosted compute [7] |
| Operational burden | Lowest | Moderate; you own code, deployment and Azure resources |

Two lines in that table decide most cases: **who builds and runs it** and **where the data and network boundary must be**. If your team has no one who can own an Azure deployment pipeline, Foundry hosted agents are the wrong start. If a regulator requires private networking for the agent's data path, a SaaS-only design is the wrong start.

## Cost models compared

The two platforms bill in different units, so compare scenarios, not list prices.

### Copilot Studio

Prices as of December 2026 [8][9]:

- Copilot Credit pack: $200 per pack per month for 25,000 Copilot Credits [9].
- Pay-as-you-go: billed monthly for credits used, through an Azure subscription; up to 20 percent savings with prepaid Copilot Credit Commit Units [9].
- Microsoft 365 Copilot ($30 per user per month, paid yearly) includes Copilot Chat and the standard harness for internal agents [9].

Billing rates per feature [8]:

| Feature | Copilot Credits |
|---|---|
| Classic answer | 1 |
| Generative answer | 2 |
| Agent action | 5 |
| Tenant graph grounding for messages | 10 |
| Agent flow actions (per 100 actions) | 13 |
| Content processing tools (per page) | 8 |

The important footnote: for users licensed with Microsoft 365 Copilot, using an agent under their own identity, these features carry "no charge" within fair usage limits [8]. Four exceptions matter for architects [8]:

- Generative answers are charged unless the agent was created in Agent Builder in Microsoft 365 and the answer doesn't use tenant graph grounding. A Copilot Studio agent's generative answers therefore cost credits even for licensed users.
- Autonomous runs (event triggers, flows that start without a user) are charged at the standard rate.
- The inclusion does not apply to agents on the Microsoft Copilot harness.
- Computer-using agent usage is not included.

So a help desk agent on the standard harness for licensed employees pays mainly for its generative answers, while the same agent running autonomously overnight or on the Microsoft Copilot harness consumes credits for every feature.

### Microsoft Foundry

The Foundry Agent Service pricing page says: "There is no additional charge for creating or running Foundry-native agents using prompts and workflows" [7]. You pay for [7]:

- **Model tokens**, at the rates of the model you deploy.
- **Tools**: file search storage per GB per day (1 GB free), code interpreter per session, web search and custom search per 1,000 transactions; Grounding with Bing, Foundry IQ, SharePoint, Fabric data agent and Logic Apps connectors are billed separately.
- **Hosted agents**: "the underlying container compute consumed per hour" (vCPU and memory).

The page shows the actual rates only through the pricing calculator [7]. Build a cost model with your expected tokens per conversation, conversations per month and tool calls.

### How to compare fairly

1. Define three real conversations: short, typical and long.
2. Count steps: knowledge searches, tool calls, flow actions.
3. Price them in Copilot Credits on the harness you would use, and decide who is licensed for Microsoft 365 Copilot.
4. Price the same conversations in Foundry: tokens in and out, tool transactions, hosted compute if any.
5. Add the people cost: Foundry needs developers and an Azure operations owner; Copilot Studio needs makers and a Power Platform admin.

The first video of this unit names consumption-based costs as a hidden pitfall of both platforms. That is still true. Neither has a flat price for an agent with unknown usage.

## The decision table

Answer these questions for one specific agent. Mostly left column: Copilot Studio. Mostly right column: Foundry. Mixed: consider hybrid.

| Question | Points to Copilot Studio | Points to Foundry |
|---|---|---|
| Who uses it? | Employees in Teams and Microsoft 365 | Customers in your own app, or other systems |
| Who builds and maintains it? | Makers with IT support | A development team with CI/CD |
| What does it mostly do? | Answers, approvals, connector actions, document work | Custom orchestration, multi-agent logic, heavy integration |
| Model needs | Managed models are fine; some external choice | Specific or fine-tuned models, model routing, own models |
| Data path | Microsoft 365 data and Power Platform connectors | Private data stores, private networking required |
| Governance owner | Power Platform and Microsoft 365 admins | Azure platform team |
| Evaluation | Test panel, analytics | Automated evaluations in CI, tracing |
| Time to first pilot | Days | Weeks |

Microsoft's Inside Track adds two warnings. Do not use Copilot Studio "as the default for a small Microsoft 365 Copilot extension"; a declarative agent may be lighter. And do not start in Foundry for "a simple business workflow" unless custom runtime control is the differentiator [14].

## Hybrid: three ways to combine the platforms

The best answer is often both. Copilot Studio gives you channels, connectors and governance familiar to Microsoft 365 admins; Foundry gives you models, code and knowledge infrastructure. As of December 2026, three integration paths exist.

### 1. Call a Foundry agent from a Copilot Studio agent (preview)

A Copilot Studio agent can add a Foundry agent as a connected agent: **Agents** > **Add an agent** > **Connect to an external agent** > **Microsoft Foundry**, then the project endpoint, a name, a description and the Foundry agent ID [10]. Watch the details [10]:

- It is preview: "Preview features aren't meant for production use."
- The Foundry agent must expose the **Activity** protocol endpoint. New Foundry agents expose only Responses and A2A by default, and you can enable Activity "only programmatically, by using the REST API or the Python SDK." Without it, you get a 400 error at runtime.
- The Foundry portal still shows only Responses and A2A after you enable it. That is expected.
- Only agents from the new Foundry portal work; older ones fail with "404 - Version not found".
- The page applies to agents on the standard harness.

The description you enter decides when the main agent calls the Foundry agent, so write it like a tool description. Unit 9 covers the [A2A protocol in Copilot Studio](https://www.m365.fm/learn/course/ai-agent-engineering-professional/a2a-protocol-copilot-studio/) as another way agents talk to each other.

### 2. Use Foundry models in Copilot Studio prompts

In a prompt tool, the **Model** dropdown has a **+** to connect a model from Foundry by deployment name and base model name [11]. Limits as of December 2026 [11]:

- Only chat completion models; the endpoint must end in `/chat/completions`. A Responses endpoint fails with "Resource not found".
- GPT-5 and later models are not supported in this path.
- The connection runs through a connector named "Azure AI Foundry" that admins can govern with data policies.

This is useful when one step needs a specific model, for example a vision model for document images, while the agent itself stays in Copilot Studio. Separately, admins can allow external models from Anthropic, Mistral and xAI as an agent's primary model; models tagged preview or experimental "shouldn't be used for production purposes" [13].

### 3. Ground a Copilot Studio agent with Foundry IQ

A Foundry IQ knowledge base can serve several agents. Microsoft's Foundry IQ page says you can connect a knowledge base to a Copilot Studio agent, with two limits: connections are "supported only for agents built with the GitHub Copilot harness", and "each Copilot agent supports one Foundry IQ connection" [12]. The current harness pages name the Microsoft Copilot harness instead and do not list a GitHub Copilot harness [3][5], while the Copilot Studio pricing page also says the "GitHub Copilot harness" needs Copilot Credits [9]. Both names likely mean the same harness; check the Copilot Studio UI for the current name before you plan on it. The benefit: one permission-aware knowledge base, built once by the development team, used by both Foundry agents and Copilot Studio agents [12].

## What the videos say, and what changed

The first video of this unit compares Copilot Studio with "Azure AI Foundry" around retrieval, governance and scale. Its core points hold: an agent without retrieval invents answers, retrieval must be filtered by the user's identity, Copilot Studio is fast and connector-rich, Foundry gives control, MLOps and audit trails. Its explore, scale, govern model is a useful way to plan migration: explore in Copilot Studio, scale what works, and move parts to Foundry when governance or control needs grow.

What changed since recording:

- **Name:** Azure AI Foundry is now Microsoft Foundry [6].
- **"Hidden model controls" in Copilot Studio:** partly outdated. Makers can now pick external models when admins allow them [13] and use Foundry models in prompts [11]. Low-level parameters are still not exposed like in code.
- **Hybrid via the Agents SDK only:** there is now a direct, if preview, connection to Foundry agents [10].
- **Connector count:** the "over 1,000 connectors" figure was not rechecked for this article.

The second video moves the question from tools to architecture. It describes three failure modes (context collapse, wrongly scoped policy, orphaned knowledge) and a four-layer "decision grid": signals, context, decision node and action. Use it as a design check independent of the platform:

| Grid layer | Question | Copilot Studio answer | Foundry answer |
|---|---|---|---|
| Signals | Which events and data start the work? | Triggers, connectors, Copilot connectors | Event-driven code, Logic Apps, your queues |
| Context | What does the agent know? | Knowledge sources, Work IQ, labels | Foundry IQ knowledge bases, memory |
| Decision node | Who or what decides? | Harness and orchestrator, approvals | Your orchestration code, workflows, evaluations |
| Action | What changes in which system? | Agent flows, connector actions | Tools, APIs, hosted code |

If you cannot fill a row, the platform choice is premature. The video's "decision-confidence velocity" metrics (time to decision, rework rate, exception count) are a sensible way to measure the pilot. The 30-day pilot plan fits the experiment window Microsoft recommends. Note that the video still says "Graph connectors"; Microsoft now calls them Copilot connectors, see [unit 14](https://www.m365.fm/learn/course/ai-agent-engineering-professional/build-copilot-connectors/).

## Validate with a time-boxed bake-off

Microsoft recommends structured experiments: "Allocate one to two weeks per option" and compare Copilot Studio and Foundry on "development speed, functional coverage, and integration complexity" [1]. Then: "If a low-code solution meets functional and security requirements, proceed with that option. If not, shift to pro-code or adjust scope" [1].

A procedure that works:

1. **Fix the scope.** One agent, one user group, 20 to 40 test questions or tasks with expected results.
2. **Write non-negotiables.** Data residency, network, identity, audit, channel, languages. Any "no" ends that option.
3. **Build the thinnest version on each platform.** Same knowledge, same two or three tools.
4. **Measure.** Pass rate on the test set, latency, cost per conversation from step 3 of the cost comparison, build hours.
5. **Run the governance check.** Can your admins apply data policies, labels and lifecycle controls? Can you trace a bad answer back to its source?
6. **Decide and document.** Record why, so the decision can be revisited when the platforms change.
7. **Avoid premature multi-agent design.** Microsoft: "If a single agent meets business needs efficiently, proceed with that approach" [1].

Unit 4 shows how to [evaluate Foundry agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/) with automated evaluators, which you can also point at a Copilot Studio agent's answers during the bake-off.

## Worked example 1: an IT help desk agent

*Fictional organization. Decision based on [1][4][5][8].*

A 3,000-person company wants an IT help desk agent in Teams: answer how-to questions from 400 knowledge articles, create a ticket in the service desk system and reset MFA through an approved flow. All users have Microsoft 365 Copilot licenses.

- **SaaS check:** no ready-made agent covers their ticket system.
- **Platform:** Copilot Studio, standard harness. The work is "short and bounded" [5], the users are employees in Teams, and the service desk has a Power Platform connector.
- **Cost:** agent actions and flows called by licensed users under their own identity fall under the "no charge" inclusion; generative answers from the knowledge articles still cost 2 credits each [8]. A nightly autonomous run that closes stale tickets is charged at standard rates, so the team estimates it separately.
- **Governance:** the agent lives in a production environment covered by a data policy that blocks non-business connectors [15].
- **Why not Foundry:** no custom model, no private network requirement, no developer team to own a deployment.

## Worked example 2: insurance claims triage

*Fictional organization. Decision based on [1][2][6][7][10][12].*

An insurer wants an agent that reads incoming claims with attachments, checks them against policy terms and fraud rules, drafts a decision and hands complex cases to an adjuster. Claim data must stay on private networks. Adjusters work in Teams.

- **Platform:** Foundry for the core. A hosted agent built with Microsoft Agent Framework runs the triage logic, a Foundry IQ knowledge base holds policy terms with permission trimming [12], and the standard setup provides private networking [1].
- **Cost:** model tokens, Foundry IQ and hosted compute per hour [7], modelled per claim.
- **Front door:** a Copilot Studio agent in Teams lets adjusters ask about a claim. It calls the Foundry agent as a connected agent once the preview is accepted by the risk team [10]; until then, the team publishes the Foundry agent to Microsoft 365 Copilot and Teams directly, or builds a thin custom engine agent with the Microsoft 365 Agents SDK [2] in front of it (both in unit 13, [custom engine agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/custom-engine-agents/)).
- **Why not Copilot Studio only:** private networking and custom orchestration with fraud rules in code are non-negotiable.

## Common mistakes

- **Starting from the tool you know.** Run the SaaS check and the decision table first.
- **Picking the most capable harness by default.** It can cost more and respond slower without better results [5].
- **Comparing list prices.** Compare priced conversations, including licensed and autonomous usage [8].
- **Building production on previews.** The Foundry agent connection is preview [10]; preview or experimental external models are not for production [13].
- **Ignoring the people cost.** Foundry needs a team that owns code, deployments and Azure resources.
- **Going multi-agent too early.** One well-scoped agent beats three loosely coupled ones [1].
- **Forgetting governance on the hybrid seam.** The "Azure AI Foundry" connector and other connectors fall under Power Platform data policies [11][15].

## Limits and status as of December 2026

| Item | Status | Source |
|---|---|---|
| Copilot Studio harnesses | Three: Microsoft Copilot, Customer Conversation, standard | [3][4] |
| Copilot Credit pack | $200 per month for 25,000 credits | [9] |
| Microsoft 365 Copilot inclusion | No charge for licensed users under their own identity; not for most generative answers, the Microsoft Copilot harness, autonomous runs or computer use | [8] |
| Foundry prompt agents | No additional charge; tokens and tools billed | [7] |
| Foundry agent in Copilot Studio | Preview; Activity endpoint via API or SDK only | [10] |
| Foundry models in prompts | Chat completions only; no GPT-5 or later | [11] |
| Foundry IQ in Copilot Studio | One connection per agent; harness restriction | [12] |
| Data policy enforcement | All tenants; exemptions no longer supported | [15] |

## FAQ

### Should I use Copilot Studio or Azure AI Foundry?

Azure AI Foundry is now Microsoft Foundry. Use Copilot Studio for employee-facing agents with connectors, approvals and Microsoft 365 channels. Use Foundry when you need model choice, custom code, network isolation or deep integration. Check first whether a ready-made agent fits [1][6].

### Is Microsoft Foundry more expensive than Copilot Studio?

It depends on usage. Foundry prompt agents have no extra charge, but you pay tokens, tools and hosted compute [7]. Copilot Studio bills Copilot Credits per action; many features are free for Microsoft 365 Copilot licensed users, but generative answers usually are not [8]. Price real conversations on both.

### Can Copilot Studio use Foundry agents?

Yes, in preview as of December 2026. You add the Foundry agent under **Connect to an external agent**, and the Foundry agent needs the Activity endpoint enabled through the REST API or Python SDK [10].

### Can I use my own model in Copilot Studio?

Partly. Prompts can use Foundry chat completion models (not GPT-5 or later) [11], and admins can allow external models from Anthropic, Mistral and xAI as the primary model [13].

### What is a harness in Copilot Studio?

The runtime between your agent design and the model. It decides when to call the model, what to send and which tools to run. The choice affects billing and features [3][4].

### Do I need developers for Microsoft Foundry?

For prompt agents in the portal, less so. For hosted agents, private networking, CI/CD and evaluations, yes. Microsoft positions Foundry as pro-code and low-code PaaS [1].

### When should I move an agent from Copilot Studio to Foundry?

When you hit real limits in orchestration, runtime control, model selection or deployment architecture [14], not because a new option exists. Microsoft treats a harness change as "re-architecture rather than component conversion" [5]; the same applies to a platform move.

## Conclusion and next steps

There is no winner between Copilot Studio and Microsoft Foundry, only a fit for a specific agent. Check for a ready-made agent first. Then let the users, the builders, the data boundary and the cost of real conversations decide. Pick the lightest option that meets your non-negotiables, prove it in a one to two week bake-off, and use the hybrid paths where one platform alone falls short, keeping in mind which of them are still preview.

**Next steps**

- [ ] Run the SaaS check and the decision table for one planned agent
- [ ] Price three real conversations on both platforms
- [ ] Write your non-negotiables (network, identity, audit, channels) before any build
- [ ] Plan a one to two week bake-off with a shared test set
- [ ] Watch both videos of unit 16 on the [course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/), keeping the changes above in mind
- [ ] Continue with unit 17, [enterprise AI with Power Platform](https://www.m365.fm/learn/course/ai-agent-engineering-professional/power-platform-ai-enterprise-architecture/)

**Glossary on m365.fm:** [Copilot Studio](https://www.m365.fm/entity/copilot-studio/) · [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/) · [Foundry Agent Service](https://www.m365.fm/entity/foundry-agent-service/) · [Foundry IQ](https://www.m365.fm/entity/foundry-iq/) · [Copilot Credits](https://www.m365.fm/entity/copilot-credits/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Dates are the "last updated" dates shown on the pages.

1. Technology plan for AI agents across your organization (Cloud Adoption Framework; last updated December 18, 2025). Microsoft Learn. https://learn.microsoft.com/azure/cloud-adoption-framework/ai-agents/technology-solutions-plan-strategy (S)
2. Compare AI agent solutions (training module unit). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/introduction-microsoft-ai-agent-solutions/6-choose-your-agent-solution (S)
3. Harnesses in Copilot Studio (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview (S)
4. Agents overview (Copilot Studio; last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/agents-overview (S)
5. Compare Copilot Studio agent harnesses (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/guidance/choose-harness (S)
6. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
7. Foundry Agent Service pricing. Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service/ (S)
8. Billing rates and management (Copilot Studio; last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
9. Microsoft Copilot Studio pricing. Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio (S)
10. Connect to a Microsoft Foundry agent (preview) (last updated August 28, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-foundry-agent (S)
11. Bring your own model for your prompts (last updated August 3, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/bring-your-own-model-prompts (S)
12. What is Foundry IQ? (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-foundry-iq (S)
13. Choose an external model as the primary AI model (last updated August 3, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/microsoft-copilot-studio/authoring-select-external-response-model (S)
14. Start light, scale intentionally: Choosing the right Microsoft agent architecture (David Hirning, August 27, 2026). Microsoft Inside Track. https://www.microsoft.com/insidetrack/blog/start-light-scale-intentionally-choosing-the-right-microsoft-agent-architecture/ (S)
15. Configure data policies for agents (last updated October 22, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Written from Microsoft Learn and microsoft.com research on December 4, 2026, the English video summaries of EA5sfnHAF7E and jhGmUFD5lQs and the German transcript of EA5sfnHAF7E.
- Video EA5sfnHAF7E: "Azure AI Foundry" renamed [6]; "hidden model controls" partly outdated [11][13]; hybrid now also via direct Foundry agent connection [10]; "over 1,000 connectors" not rechecked. Video jhGmUFD5lQs: "Graph connectors" are now Copilot connectors; its metrics and 30-day plan are presented as the video's method, not Microsoft guidance.
- Our own additions without a Microsoft source: side-by-side rows "Builders" and "Operational burden" (derived from [1][6][7]), the decision table, the cost comparison procedure, the grid-to-platform mapping, both worked examples (fictional).
- Open issue: the Foundry IQ page [12] restricts Copilot Studio connections to the "GitHub Copilot harness", a name not found on the current harness pages [3][5] (the choose-harness page only has an anchor with that name). Likely the earlier name of the Microsoft Copilot harness; flagged in the text, recheck.
- Not found: Copilot Studio pay-as-you-go price per credit (not on [9] or [8]); Foundry Agent Service rates (shown only via calculator on [7]).
- The CAF page [1] predates the harness model (December 2025); used only for the platform-level decision.
- Volatile, recheck monthly: harnesses and their billing [3][4][5], Copilot Credit rates and inclusions [8][9], Foundry agent connection preview [10], BYOM model limits [11], Foundry IQ in Copilot Studio [12].
- Word count H1 to end of conclusion (`wc -w`): 4313.

### Round A: fact check 2026-12-04

- Rechecked today: [3] (definition, three harnesses, no "GitHub Copilot harness"), [6] (10,000+ models, quotes, prompt and hosted agents, dashboards preview), [8] (rates and footnotes), [9] ($200 per 25,000-credit pack per month, up to 20% with Commit Units, Microsoft 365 Copilot $30 with standard harness for internal agents; no PAYG per-credit rate on the page), [10] (preview, path, Activity endpoint, 400/404, standard harness), [11] (chat completions only, no GPT-5 family, "Azure AI Foundry" connector policy), [12] (Copilot Studio connection limits).
- Fixed: licensed-user inclusion missed the generative answer exception in [8] footnote 2; corrected in the cost section, worked example 1, limits table and FAQ.
- Added: [9] also uses the name "GitHub Copilot harness" (needs Copilot Credits), so the naming split is now between [12]/[9] and [3]/[5]/[8]; still open, flagged in text.
- Not rechecked (fetch budget): [1], [2], [4], [5], [7], [13]-[15]. Foundry Agent Service rates still only via calculator.

### Round B: critic/SEO/expert 2026-12-04

- Checked: short answer, meta title 52 and description 148 characters, keyword in H1, intro and H2s, 7 FAQ, course page 2x plus "About this unit", prev (unit 15) and next (unit 17) links correct.
- Expert fixes: Foundry channels row and worked example 2 now name direct publishing of Foundry agents to Microsoft 365 Copilot and Teams (covered in unit 13) as the simpler front door; network row reworded from "no customer network" to "runs in Microsoft's service, not in your network".
- Open: "GitHub Copilot harness" naming split from Round A; Power Platform virtual network support for Copilot Studio connectors not covered (no source opened, fetch budget exhausted).
