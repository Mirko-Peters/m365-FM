# SEO metadata

| Field | Value |
|---|---|
| Meta title | Custom Engine Agents: Copilot Studio or Agents Toolkit? (55 characters) |
| Meta description | Build custom engine agents for Microsoft 365 Copilot: manifest, Agents SDK, streaming, publishing, costs, and when Copilot Studio is the better choice. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-agent-engineering-professional/custom-engine-agents/` |
| Main keyword | custom engine agents |
| Search intent | Practical, developer view: "What exactly is a custom engine agent in Microsoft 365 Copilot, how do I build and ship one, and should I use Copilot Studio or the Microsoft 365 Agents Toolkit with the Agents SDK?" Audience: developers and solution architects who build agents for Microsoft 365 |
| Secondary keywords | custom engine agent Microsoft 365 Copilot, Copilot Studio vs Agents Toolkit, Microsoft 365 Agents SDK, customEngineAgents manifest, convert declarative agent to custom engine agent, Teams SDK streaming citations, publish Foundry agent to Microsoft 365 Copilot, custom engine agent licensing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4580 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "custom engine agents Microsoft 365 Copilot overview" and "Copilot Studio vs Agents Toolkit custom engine agent". Round B reran "custom engine agents Microsoft 365 Copilot guide": the top results are all Microsoft Learn (overview, "Compare declarative and custom engine agents", the extensibility decision guide, the training unit "When to use custom engine agents"). Third-party guides barely rank, so the gap is practical depth, not coverage.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Custom engine agents for Microsoft 365 overview" (November 2026) | 2,000 | official tool table, channels, publishing, manifest version, message-ordering rules | no worked example, no cost comparison, no decision path from requirement to tool |
| learn.microsoft.com training module "Introduction to custom engine agents" | 2,500 over several pages | good concepts | older naming in places, no current billing or publishing details |
| learn.microsoft.com "Convert your declarative agent to a custom engine agent" (March 2026) | 1,000 | exact manifest change, consent behavior | only one migration path |
| team400.ai "User experience features for custom engine agents" (July 2026) | 1,450 | adoption angle on streaming and citations | no SDK details, no code, no decision matrix, no governance |

**Gaps this article fills:** one page that goes from "do I even need a custom engine agent" to a shipped app package: the decision between Copilot Studio and the Agents Toolkit path, the exact manifest block, the streaming rules that break agents in Copilot Chat, publishing routes, the billing difference between Copilot Credits and your own Azure bill, and a test plan. Extension types in general (declarative agents, plugins, connectors) stay in unit 12, and the Copilot Studio versus Foundry platform choice stays in unit 16.

---

# Custom Engine Agents for Microsoft 365 Copilot: Build, Ship and Choose the Right Tool

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A custom engine agent is an agent for Microsoft 365 Copilot and Teams where you bring your own orchestration and your own AI models instead of using Copilot's orchestrator [1]. You can build one low-code in Copilot Studio, or pro-code with the Microsoft 365 Agents SDK or Teams SDK, scaffolded and deployed with the Microsoft 365 Agents Toolkit, or from Microsoft Foundry [1]. In the app package, it is a bot registered under `copilotAgents.customEngineAgents` in app manifest version 1.21 or later [1][2]. Choose Copilot Studio when a managed SaaS service and Copilot Credits fit; choose the Agents Toolkit path when you need full control of models, code, hosting or store distribution [1][8][9].

> **Key takeaways**
> - "Custom engine" means you own the brain: the orchestrator, the model and the hosting. A declarative agent reuses Copilot's orchestrator and models [1].
> - The manifest change is small: a `bots` entry with the `copilot` and `personal` scopes and a `customEngineAgents` entry of type `bot` [2][3].
> - A manifest holds either a declarative agent or a custom engine agent node, not both [2].
> - In Copilot Chat, a turn should use one streaming sequence. Finish it with `endStream()` before you send anything else [1].
> - Proactive and asynchronous messages work with the Teams SDK, but not for agents built with Copilot Studio [4].
> - Copilot Studio bills Copilot Credits; many features are free for Microsoft 365 Copilot licensed users, but generative answers usually are not. A pro-code agent runs on your own Azure bill [8][9].
> - Only agents built with the Teams SDK, the Agents SDK or Foundry can go to the Microsoft Commercial Store through the Agents Toolkit [1].

> **About this unit:** This is unit 13 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about agents that run their own engine inside Microsoft 365 Copilot and Teams. The previous unit covers the [ways to extend Microsoft 365 Copilot](https://www.m365.fm/learn/course/ai-agent-engineering-professional/extend-microsoft-365-copilot/). The next unit covers [building Copilot connectors](https://www.m365.fm/learn/course/ai-agent-engineering-professional/build-copilot-connectors/).

## What makes an agent "custom engine"

Microsoft 365 Copilot has two families of agents. A [declarative agent](https://www.m365.fm/entity/declarative-agent/) is configuration: instructions, knowledge and actions that Copilot's own orchestrator and models run. A [custom engine agent](https://www.m365.fm/entity/custom-engine-agent/) replaces that engine. Microsoft describes it as giving developers "the flexibility to bring their own orchestration and AI services," with "full control over workflows, AI models, and integrations" [1].

Three things follow from that, and all three are listed on Microsoft's overview page [1]:

- **Custom orchestration.** You decide how a request is planned, which tools run in which order, and when the agent asks back.
- **Flexible models.** You can use foundation models, fine-tuned models or industry-specific models.
- **Proactive automation.** The agent can start workflows and send messages on its own, not only answer.

The price for that control is responsibility. With a pro-code approach, you provide the orchestration and the hosting yourself [1]. Copilot does not ground your agent for you either. A Copilot Studio agent has native access to Microsoft 365 content and Copilot connector content. A pro-code agent reaches the same data through Microsoft Graph APIs and the Retrieval API [1].

The first video of this unit shows three failure cases (a DLP rule, a regional procedure, a compliance question) that plain Copilot answers generically. The video's fix is retrieval with [Azure AI Search](https://www.m365.fm/entity/azure-ai-search/), an orchestrator such as [Semantic Kernel](https://www.m365.fm/entity/semantic-kernel/) or LangChain, actions, and guardrails. That architecture is still valid. Two details have moved on since the recording: the video shows app manifest schema 1.22, while Microsoft's minimum for custom engine agents is 1.21 [1][2], and the Teams AI library it relies on is now presented as the Teams SDK [1]. For Foundry, Microsoft now lists the Agent Framework SDK, the successor of Semantic Kernel [1] (see unit 7).

### When you do not need one

A custom engine agent is more work to build, host, secure and run. You do not need it when:

- Copilot's orchestrator and models are good enough, and you only need instructions, a few knowledge sources and API actions. That is a declarative agent, covered in [unit 12](https://www.m365.fm/learn/course/ai-agent-engineering-professional/extend-microsoft-365-copilot/).
- The data is the problem, not the reasoning. Then a [Copilot connector](https://www.m365.fm/learn/course/ai-agent-engineering-professional/build-copilot-connectors/) brings the content into Copilot, and Copilot can answer from it.
- You want a quick internal helper that makers maintain. Copilot Studio is the faster route.

You do need one when the model must be your choice (fine-tuned, regional, or a specific version), when the workflow has steps that must run in a fixed, tested order, when the agent must act without a user prompt, or when you sell the agent to other tenants.

## The five ways to build one

Microsoft lists five tools for custom engine agents [1]. They are not five equal options. Two are runtimes, one is tooling, one is a SaaS builder, and one is an agent platform.

| Tool | Approach | Languages | Channels | Publishing |
|---|---|---|---|---|
| Copilot Studio | Low-code, fully managed SaaS | Not applicable | Microsoft 365 Copilot, Teams, partner apps, mobile apps, custom websites | My organization |
| Microsoft 365 Agents SDK | Pro-code, full-stack, multi-channel | C#, JavaScript, Python | Microsoft 365 Copilot, Teams, partner apps, mobile apps, custom websites | My organization, ISV/store |
| Teams SDK (formerly Teams AI library) | Pro-code, tailored for Teams | C#, TypeScript, JavaScript, Python | Microsoft 365 Copilot, Teams | My organization, ISV/store |
| Microsoft Foundry | Low-code or pro-code | Python, C# | Microsoft 365 Copilot and Teams; other channels need custom integration | My organization, ISV/store |
| Microsoft 365 Agents Toolkit | Pro-code tooling for scaffolding, debugging and deployment | Works with the SDKs above | Not a runtime | Packages and deploys |

Source: Microsoft's custom engine agents overview, as of December 2026 [1].

A few points that the table hides:

- **The Agents SDK is plumbing, not intelligence.** Microsoft calls it "the plumbing layer between a user sending a message... and whatever logic you built to respond" [5]. It "isn't an AI model, an orchestration engine, or a no-code builder" [5]. It normalizes messages into an `Activity`, routes them to handlers, tracks state across turns and translates replies back into each channel's format [5]. You bring the orchestrator: Semantic Kernel, LangChain, the Agent Framework, or your own code.
- **The Teams SDK includes an action planner orchestrator** and is tuned for Teams [1]. It is the natural choice when Teams is the only surface.
- **The Agents Toolkit is how you work, not what runs.** It is a free Visual Studio Code extension, previously called Teams Toolkit [6]. It creates the Microsoft Entra app and bot registrations, provisions Azure resources with Bicep, supports `dev`, `test` and `prod` environments, and offers the Microsoft 365 Agents Playground (formerly Teams App Test Tool) for local chats without a tenant or a tunnel [6].
- **Foundry agents can be published to Copilot directly.** Publishing from Foundry "automatically provisions Azure Bot Service and Entra ID"; for custom logic or single sign-on, Microsoft suggests a proxy app built with the Agents Toolkit [1].

As of December 2026, the Agents SDK supports C# on .NET 8, JavaScript on Node.js 18 and later, and Python 3.9 to 3.11 [5]. The TeamsFx SDK is deprecated; its community-only support on GitHub ran until September 2026 [6]. Move old projects to the Teams SDK or the Agents SDK.

One more trap: Microsoft recommends Work IQ Dev Tools for declarative agents and plugins, but it "doesn't target custom engine agents" [1]. Do not start a custom engine project there.

## Copilot Studio or the Agents Toolkit?

This is the decision the second video of this unit is about. The video compares Copilot Studio with "Teams Toolkit", which is now the Microsoft 365 Agents Toolkit [6]. Its four-layer model (model, orchestrator, grounding, skills) is a useful way to ask the right questions.

| Question | Copilot Studio | Agents Toolkit + Agents SDK or Teams SDK |
|---|---|---|
| Who builds and maintains it? | Makers and developers in a SaaS designer | Developers in a code repository |
| Who hosts it? | Microsoft, as a managed service [1] | You, typically on Azure (App Service, Bot Service, Foundry) [9] |
| Model choice | Models offered in Copilot Studio | Any model you can call, including fine-tuned ones [1] |
| Orchestration | Copilot Studio's orchestration and topics | Your own code or framework [1][5] |
| Grounding in Microsoft 365 data | Native access to Microsoft 365 and connector content [1] | Microsoft Graph APIs and the Retrieval API [1] |
| Proactive and async messages | Not supported in Copilot [4][7] | Supported with `SendActivity` in the Teams SDK [4] |
| Store distribution | My organization only [1] | Organization or Microsoft Commercial Store [1] |
| Billing | Copilot Credits [8] | Your Azure consumption for models, hosting and Bot Service [9] |
| Governance | Power Platform environments and admin center | Your own CI/CD, Azure policies, app catalog |

### A quick decision path

1. **Does the agent have to be sold to other tenants?** Yes: Agents Toolkit path. Copilot Studio publishes to your organization only [1].
2. **Must the agent act on its own, for example remind users or report back after a long job?** Yes: Agents Toolkit with the Teams SDK or Agents SDK. Copilot Studio agents in Microsoft Copilot do not post messages back from inactivity triggers [7], and asynchronous and proactive messaging is not supported for agents built with Copilot Studio [4].
3. **Do you need a specific model or a fixed, unit-tested pipeline?** Yes: Agents Toolkit path, or Foundry if the agent already lives there (see [unit 3](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/)).
4. **Is there no developer team to own code, deployments and on-call?** Then Copilot Studio, even if a feature is missing. An unowned code base is worse than a smaller feature set.
5. **Otherwise** start in Copilot Studio, measure, and move when a real limit hits you.

The broader platform question, Copilot Studio or Foundry for an enterprise agent, is the topic of [unit 16](https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/). This unit stays with the Microsoft 365 surface.

## Building a custom engine agent with the Agents Toolkit, step by step

You need Visual Studio Code, the Agents Toolkit, a tenant that allows custom app upload, and an Azure subscription. Template names change between releases, so follow the menu.

1. **Scaffold.** In the Agents Toolkit, create a new agent or app and pick a custom engine agent or bot template in your language. The Toolkit sets up the project, the app manifest, an Entra app and a bot registration [6].
2. **Choose the orchestrator.** In the agent's message handler, call your orchestration layer. The Agents SDK does not care which one it is [5]. Keep this layer in its own module, so you can test it without a chat channel.
3. **Wire grounding.** For Microsoft 365 content, call Microsoft Graph or the Retrieval API with the user's delegated token, so the user's permissions apply [1]. For your own content, use your retrieval stack, for example the RAG pipeline from [unit 5](https://www.m365.fm/learn/course/ai-agent-engineering-professional/rag-pipeline-azure/).
4. **Test locally.** Use the Agents Playground to chat with the agent and see Adaptive Cards as Teams renders them, without a tenant or a tunnel [6]. Use Dev Tunnels when you need to test inside Teams or Copilot [6].
5. **Add the Copilot UX.** Streaming, citations, AI labels, feedback buttons and prompt starters (next section) [4].
6. **Provision and deploy.** Let the Toolkit create the Azure resources with Bicep for each environment [6]. Keep `dev`, `test` and `prod` apart from day one.
7. **Enable the agent in Copilot.** Make sure the manifest has the `copilot` scope and the `customEngineAgents` block (below) [3].
8. **Upload and publish.** Sideload for testing, then publish to your organization through the Microsoft 365 admin center, or to the store through Partner Center [2].

### The manifest block that turns a bot into a Copilot agent

Custom engine agents require app manifest version 1.21 or later [1][2]. The Teams SDK documentation shows the manual edit [3]:

```json
"bots": [
  {
    "botId": "<your-bot-id>",
    "scopes": ["personal", "team", "groupChat", "copilot"]
  }
],
"copilotAgents": {
  "customEngineAgents": [
    {
      "type": "bot",
      "id": "<your-bot-id>"
    }
  ]
}
```

Three rules matter here:

- The bot needs the `copilot` scope, and `personal` is also required for Microsoft 365 Copilot [3].
- The `id` in `customEngineAgents` must match the bot ID.
- A manifest can contain a declarative agent node or a custom engine agent node, not both [2]. If you want both experiences, ship two apps.

The Teams developer CLI can add the block for you with `teams app update <appId> --scopes personal,team,copilot`, which also bumps the app version [3]. Afterwards, upload the manifest again or sideload the zip with `manifest.json` and both icons, then reinstall the app [3].

### Converting an existing declarative agent

If you already shipped a declarative agent and now need your own engine, Microsoft supports a conversion [2]:

- It works for declarative agents built with the Agents Toolkit. Agents made in Agent Builder in Microsoft 365 Copilot are not supported [2].
- Add the `bots` node, replace `declarativeAgents` with `customEngineAgents`, increment `version`, and keep the app `id` [2].
- Users see no change if the name and logo stay the same, but users who pinned the agent must pin it again [2].
- If the update changes capabilities or permissions, existing users are not updated automatically. They get an update prompt in Copilot and Teams and must approve it, and admin approval may also be needed depending on tenant consent settings [2].

Announce that prompt, or the stale agent will look like a bug.

## The Copilot experience you have to build yourself

With a declarative agent, Copilot provides the chat experience. With a custom engine agent, you provide it. Microsoft lists these features for custom engine agents [4]:

| Feature | What it does | How |
|---|---|---|
| Prompt starters | Predefined prompts to start a chat | Defined in the manifest |
| Suggested prompts | Next-step prompts based on context | Teams SDK, can appear in Adaptive Cards |
| Streaming responses | Shows progress while the agent works | Teams SDK streaming |
| Citations | Shows the sources behind an answer | Returned by your model, rendered through the Teams SDK |
| AI labels | Marks AI-generated messages | Added automatically with the Teams SDK |
| Feedback loop | Thumbs up or down on answers | Feedback buttons in the Teams SDK |
| Async and proactive messages | Follow-ups after long tasks, reminders, alerts | `SendActivity` in the Teams SDK; not for Copilot Studio agents |

### The streaming rules that break agents

Microsoft's overview sets these message-ordering rules [1]:

- Use one streaming sequence per turn. Create one `StreamingResponse` object and finalize it with `endStream()` before you send any other message.
- Attach media inside the stream with `setAttachments()`, not as a separate non-streaming activity.
- Do not start a new stream before the previous one is finished.
- Serialize outgoing messages.
- For follow-ups after `endStream()`, set `replyToId` so the message stays in the same thread.

A common bug is a card sent in parallel to a stream: answers then arrive out of order or get cut off in Copilot Chat. Write one function that owns the outgoing messages of a turn, and let everything else go through it.

### Citations are part of your grounding design

Citations only help if they point to something the user can open. If your retrieval returns chunks, carry the source URL and title through the whole pipeline, so the reply can cite them. This connects to the grounding work in [unit 20](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-grounding-hallucinations/).

## Building the same agent in Copilot Studio

Copilot Studio is listed as the low-code way to build a custom engine agent [1]. Publishing to Copilot works like this, as of December 2026 [7]:

1. Publish the agent at least once in Copilot Studio.
2. Go to **Channels** and select the **Microsoft 365 and Microsoft Teams** tile.
3. Keep **Make agent available in Microsoft Copilot** selected. Without it, the agent only appears in Teams.
4. Select **Add channel**.
5. Under **Availability options**, share it with users, copy an install link, download the app package as a .zip, or select **Show to everyone in my org** > **Submit to org catalog** for admin approval.

Things to know before you promise features [7]:

- All agent users must be able to use Microsoft Copilot, and the organization must allow Power Platform apps to be added to Teams.
- In Microsoft Copilot, the Conversation Start topic is not supported, Adaptive Cards with `Action.Execute` are not supported, and GIFs, basic cards, video and images can return `ContentFiltered`. Use Adaptive Cards for images.
- Inactivity triggers fire but do not post messages back.
- In Teams group chats and channels, agents cannot use knowledge sources that need end-user authentication, such as SharePoint.
- Adding an agent to Teams shares agent content and user chat content with Teams, and that data "might flow outside of your organization's compliance and geographic or regional boundaries" [7].

If your design depends on any of these, that is your signal to move to the Agents Toolkit path.

## Costs and licensing as of December 2026

The two paths are billed in completely different ways.

**Copilot Studio** meters Copilot Credits. The current rates are 1 credit for a classic answer, 2 for a generative answer, 5 for an agent action, and 10 for tenant graph grounding [8]. Agent flow actions cost 13 credits per 100 actions, and premium text and generative AI tools cost 10 credits per 1,000 tokens [8]. For users with a Microsoft 365 Copilot license, these features show "No charge," but only when the agent runs under that user's authenticated identity, within fair usage limits [8]. Exceptions: generative answers are charged unless the agent was created in Agent Builder and does not use tenant graph grounding; agent flow runs started autonomously are charged; agents on the Microsoft Copilot harness and Computer-Using Agent usage are not included [8]. The [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) page in our glossary explains the units.

**Pro-code custom engine agents** run on your bill. Microsoft's cost guidance says to "budget for your own orchestration, models, and hosting," and points to Foundry, App Service and Azure Bot Service pricing [9]. That means:

- model tokens (often the largest item),
- hosting for the agent service,
- Bot Service messaging,
- your retrieval stack (for example Azure AI Search),
- monitoring and logs.

Microsoft's cost page does not state which Microsoft 365 Copilot license, if any, a custom engine agent itself requires [9]. Check user eligibility in your tenant before you size a rollout, and do not assume that unlicensed users can reach the agent in Copilot Chat. Note also that Microsoft 365 Copilot APIs are available at no extra cost to Copilot-licensed users, and "support for users without a Microsoft 365 Copilot license is currently not available" [9]. If your agent calls the Retrieval API, that rule applies to your users.

The second video's advice (set spending controls before you scale) still holds; take rates from [8].

## Worked example: a policy assistant for a regional sales team

This example is illustrative.

**Situation.** A sales organization in three regions wants an agent in Copilot Chat that answers "Can I offer this discount in Austria?" from regional pricing rules, and that also checks a deal in the CRM. Rules change monthly. Legal wants every answer to cite the rule version.

**Decision.**

- A declarative agent with SharePoint knowledge would answer most questions, but cannot guarantee that the rule version is cited and cannot run the fixed approval logic.
- Copilot Studio could do the CRM lookup through a connector, but the team also wants a nightly proactive message to account managers whose open deals break a new rule. Copilot Studio agents do not support proactive messages in Copilot [4][7].
- Result: a custom engine agent with the Agents SDK, scaffolded with the Agents Toolkit.

**Build.**

1. Orchestrator: a small, deterministic pipeline. Step one classifies the question (rule lookup, deal check, or both). Step two retrieves the rule from a versioned index. Step three calls the CRM API with the user's identity. Step four composes the answer with a model call.
2. Grounding: rules in Azure AI Search with the version and URL as fields, so every answer can cite "Pricing rules AT, version 2026-11".
3. UX: one `StreamingResponse` per turn with an informative update ("Checking rule set AT...") and citations at the end [1][4].
4. Proactive job: a nightly function compares open deals with the newest rules and sends a proactive message through the Agents SDK to the account owner.
5. Manifest: `copilot` and `personal` scopes, `customEngineAgents` block, version 1.21 or later [1][3].
6. Environments: `dev` with test data, `test` with a ten-person pilot, `prod` after sign-off [6].

**Result.** The team owns a service, a model deployment and an index. In exchange, every answer is traceable to a rule version.

## Test plan before you ship

A demo is not a release. The second video calls the first agent "not the finish line," and that is the right mindset. Use this plan as a minimum. It is our recommendation, not a Microsoft procedure.

| Test | What you check | Pass condition |
|---|---|---|
| Permission test | Two users with different access ask the same question | Each only sees content they can open |
| Streaming test | Long answers with cards and citations in Copilot Chat, Teams and the mobile app | No cut-off or reordered messages |
| Failure test | Model timeout, retrieval index down, CRM returns 403 | The agent says what failed and does not invent an answer |
| Prompt injection test | A retrieved document contains instructions | The agent ignores them (see [unit 18](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/)) |
| Update test | Ship a manifest update with a new permission | Users get the consent prompt; the agent keeps working for those who accept [2] |
| Cost test | One week of pilot traffic | Token and hosting cost per conversation is known |
| Audit test | Search for a test conversation in Purview | Prompts and responses are findable [1] |

Microsoft states that prompts and responses of custom engine agents are stored in line with Microsoft 365 product terms and can be found with Content Search or Microsoft Purview [1]. Verify this with a real conversation in your tenant before compliance signs off.

## Common mistakes

- **Building a custom engine agent for a data problem.** If Copilot just cannot see the data, build a connector first.
- **Forgetting the `personal` scope.** Microsoft 365 Copilot needs it next to `copilot` [3].
- **Sending messages in parallel to a stream.** One stream per turn, finish it, then follow up with `replyToId` [1].
- **Using a service account for grounding.** Then every user sees what the service account sees. Use the user's delegated token for Microsoft 365 data.
- **Promising proactive messages in Copilot Studio.** Not supported for Copilot Studio agents [4].
- **Starting from old TeamsFx samples.** The SDK is deprecated [6].
- **No owner for the service.** It needs patching, model updates and monitoring.

## Limits and open points as of December 2026

- Copilot Studio agents publish to your organization only; store publishing through the Agents Toolkit is limited to the Teams SDK, the Agents SDK and Foundry [1].
- Foundry agents reach Microsoft 365 Copilot and Teams; other channels need custom integration [1].
- Agents Toolkit sovereign clouds: GCC-Moderate in an alpha build, GCC High and DoD not yet available, per a page last updated in March 2026 [6].
- Microsoft's overview does not say whether custom engine agents are in preview or generally available [1]. Check the release notes before each release.

## FAQ

### What is a custom engine agent in Microsoft 365 Copilot?

It is an agent that runs on your own orchestration and AI models but appears in Microsoft 365 Copilot and Teams. You build it with Copilot Studio, the Microsoft 365 Agents SDK, the Teams SDK or Microsoft Foundry, and register it as a bot under `customEngineAgents` in the app manifest [1][3].

### What is the difference between a declarative agent and a custom engine agent?

A declarative agent is configuration that Copilot's own orchestrator and models run. A custom engine agent brings its own orchestrator and models, so you get full control and also full responsibility for hosting and behavior [1]. The overview of all extension types is in [unit 12](https://www.m365.fm/learn/course/ai-agent-engineering-professional/extend-microsoft-365-copilot/).

### Should I use Copilot Studio or the Microsoft 365 Agents Toolkit?

Use Copilot Studio when a managed service, Copilot Credits billing and publishing inside your organization are enough. Use the Agents Toolkit with the Agents SDK or Teams SDK when you need your own models, proactive messages, a tested code pipeline, or store distribution [1][4][8].

### Is the Teams Toolkit the same as the Microsoft 365 Agents Toolkit?

Yes. The Microsoft 365 Agents Toolkit was previously known as Teams Toolkit [6]. Older videos and blog posts, including the second video of this unit, use the old name.

### Which manifest version do custom engine agents need?

App manifest version 1.21 or later [1]. Newer versions such as 1.22, used in the first video of this unit, also work.

### How much does a custom engine agent cost?

A Copilot Studio agent is billed in Copilot Credits, for example 2 credits per generative answer. Many features are free for Microsoft 365 Copilot licensed users, generative answers usually not [8]. A pro-code agent costs what your models, hosting and Bot Service cost on Azure [9].

### Can a custom engine agent send messages without being asked?

Yes, with the Teams SDK or Agents SDK you can send asynchronous and proactive messages such as reminders and alerts. This is not supported for agents built with Copilot Studio [4].

## Conclusion and next steps

A custom engine agent is the right tool when Copilot's own engine is the limit: your model, your pipeline, proactive behavior or store distribution. It is the wrong tool when the problem is missing data. Pick Copilot Studio unless a hard requirement forces the Agents Toolkit path. If you go pro-code, the manifest is the easy part. The real work is correct streaming, grounding with the user's permissions, a test plan and an owner.

Next steps:

1. Write down your agent's hard requirements and run them through the decision path above.
2. If you go pro-code, scaffold a project in the Agents Toolkit and get a streaming answer with one citation working in the Agents Playground.
3. Continue with the next unit on [building Copilot connectors](https://www.m365.fm/learn/course/ai-agent-engineering-professional/build-copilot-connectors/), so your agents and Copilot can see the data outside Microsoft 365.
4. Revisit [unit 7](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-agent-framework-semantic-kernel/) for the orchestration code, and [unit 11](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/) for guardrails before you let the agent act on its own.

The full course with all 20 units and the final test is on the [AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365, Copilot and agents, and explains in the show what changes for the people who build and run them.

# Sources

1. Microsoft Learn: Custom engine agents for Microsoft 365 overview (last updated 2026-11-09). https://learn.microsoft.com/microsoft-365-copilot/extensibility/overview-custom-engine-agent (S)
2. Microsoft Learn: Convert your declarative agent for Microsoft 365 Copilot to a custom engine agent (last updated 2026-03-30). https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/convert-declarative-agent (S)
3. Microsoft Learn: Teams SDK, Enabling in Copilot (last updated 2026-10-09). https://learn.microsoft.com/en-au/microsoftteams/platform/teams-sdk/teams/enabling-in-copilot (S)
4. Microsoft Learn: Custom engine agent user experience features (last updated 2025-11-19). https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/ux-custom-engine-agent (S)
5. Microsoft Learn: Microsoft 365 Agents SDK overview (last updated 2026-04-29). https://learn.microsoft.com/microsoft-365/agents-sdk/agents-sdk-overview (S)
6. Microsoft Learn: Microsoft 365 Agents Toolkit overview (last updated 2026-03-30). https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/agents-toolkit-fundamentals (S)
7. Microsoft Learn: Connect and configure an agent for Teams and Microsoft 365 (Copilot Studio) (last updated 2026-11-19). https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams (S)
8. Microsoft Learn: Copilot Studio billing rates and management (last updated 2026-11-24). https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management (S)
9. Microsoft Learn: Licensing and cost considerations for Copilot extensibility options (last updated 2026-11-16). https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/cost-considerations (S)
10. team400.ai: User experience features for custom engine agents in Microsoft 365 Copilot (July 2026), used for the competitive analysis only. https://team400.ai/blog/2026-07-copilot-custom-engine-agent-ux-features (S)

(S) = opened and checked on 2026-12-04.

# Editorial notes

- No pre-written source article for this course. Researched from Microsoft Learn and the English summaries of both unit videos (ujEbbCyKd5A "Custom Engine Agents for Microsoft 365 Copilot Chat", UFLWTp9lSbs "Copilot Studio vs Teams Toolkit").
- Outdated in the videos: Teams Toolkit is now the Microsoft 365 Agents Toolkit [6]; Teams AI library now Teams SDK [1]; the first video shows manifest 1.22, current minimum is 1.21 [1]; credit rates in the second video must be taken from [8].
- Boundaries: extension types (declarative agents, plugins, connectors) in unit 12; Copilot Studio vs Foundry in unit 16; Foundry Agent Service in unit 3; orchestration code in unit 7; connectors in unit 14.
- Our recommendation, not from a source: decision path, test plan, worked example (illustrative), "one function owns outgoing messages".
- Volatile: billing rates and licensed-user rule [8]; store publishing scope [1]; sovereign cloud support [6]; preview/GA status not stated in [1]; license requirement for custom engine agent users not stated in [9].
- Competitive analysis limited: the session's web search budget ran out after two searches for this article; no further third-party pages were checked.

## Review log

### Round 1: draft 2026-12-04

- Draft written from 9 Microsoft Learn pages opened today plus one third-party page for the competitive analysis.
- Internal links: course page (3x), units 12 and 14 (prev/next), units 3, 5, 7, 11, 16, 18, 20 (artikel-slugs.txt); entities declarative-agent, custom-engine-agent, azure-ai-search, semantic-kernel, copilot-credits, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4575.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Rechecked today: [1] (tool table, manifest 1.21, streaming rules, grounding, Work IQ Dev Tools, Foundry publishing, Purview; still no preview/GA statement), [5] (runtimes, quotes), [6] (Teams Toolkit rename, TeamsFx, sovereign clouds), [8] (rates and footnotes), [9] (cost and Copilot API license statements).
- Fixed: licensed-user "No charge" rule was incomplete. Per [8], generative answers are charged unless the agent was built in Agent Builder without tenant graph grounding, and the inclusion does not apply on the Microsoft Copilot harness. Corrected in key takeaways, cost section and FAQ. "Autonomously triggered agents" narrowed to autonomously started agent flow runs, as [8] says.
- Fixed: TeamsFx community support ended September 2026 (past tense). Sovereign cloud line now notes [6] was last updated March 2026.
- Open: license users need for custom engine agents is still not stated in [9]; preview/GA not stated in [1]. Not rechecked (fetch budget): [2], [3], [4], [7].

### Round B: critic/SEO/expert 2026-12-04

- Checked: short answer answers the intent before the first H2; meta title 55 and description 151 characters; keyword in H1, intro and H2s; 7 FAQ; course page linked 2x plus "About this unit"; prev (unit 12) and next (unit 14) links correct.
- Fixed: "Semantic Kernel is now listed as the Agent Framework SDK" was misleading; now "Agent Framework SDK, the successor of Semantic Kernel". Trimmed one filler sentence. Competitive analysis updated with a Round B search (SERP is all Microsoft Learn).
- Open: [2], [3], [4], [7] not rechecked in Round A; web fetch budget was exhausted during Round B.
