---
title: "Copilot Studio Fabric Data Agent: Setup, Auth and Limits"
summary: "Copilot Studio Fabric data agent setup: publish the data agent, add it as a connected agent, pick user authentication and test it in Teams before rollout."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-studio, fabric-data-agents, connected-agents, fabric, row-level-security]
video: "y_earoEiJH4"
video_title: "Stop Writing SQL! Use Copilot Studio for Microsoft Fabric"
video_date: 2026-10-25
keypoints:
  - "A Fabric data agent is added to a Copilot Studio agent as a connected agent under Agents > Add > Microsoft Fabric. The feature is in preview."
  - "The data agent must be published with a detailed description, and both agents must live in the same tenant."
  - "Prerequisites include a paid F2 or higher Fabric capacity (or P1 or higher with Fabric enabled) and a Microsoft 365 Copilot license for each agent maker."
  - "The data agent writes read-only SQL, DAX or KQL queries and runs them with the requesting user's identity, so row-level and column-level security still apply."
  - "Microsoft has only validated Teams as the channel. A custom agent with a connected Fabric data agent isn't currently supported in Microsoft 365 Copilot."
  - "Answers from a Fabric data agent are capped at 25 rows and 25 columns, and the data agent doesn't support non-English languages."
faq:
  - q: "Why doesn't my Fabric data agent appear in the Copilot Studio list?"
    a: "Microsoft Learn names four checks: the data agent is published and running, you're signed in with an account that has access to it, Fabric and Copilot Studio are on the same tenant, and you have the needed workspace permissions. A data agent left in draft won't show up."
  - q: "Can I call the Fabric data agent from a topic with a Redirect node?"
    a: "No. Copilot Studio currently can't redirect to Fabric data agents from a topic, and you can't reference them explicitly in the agent's instructions. The main agent's generative orchestration decides when to call the data agent, based on its description."
  - q: "Can the agent change data in my warehouse or lakehouse?"
    a: "No. Microsoft states that the Fabric data agent keeps read-only connections and only generates read queries. It doesn't create SQL, DAX or KQL statements that create, update or delete data."
  - q: "Does the Copilot Studio agent work in Microsoft 365 Copilot Chat?"
    a: "Not with a connected Fabric data agent today. The Fabric documentation says this combination isn't currently supported in Microsoft 365 Copilot and is only validated for Teams. If you need Fabric data in Microsoft 365 Copilot, publish the data agent to the Agent Store directly from Fabric."
---

To set up a Copilot Studio Fabric data agent, publish the data agent in Microsoft Fabric, open your Copilot Studio agent, go to **Agents**, select **+ Add**, choose **Microsoft Fabric**, pick the data agent and set the authentication mode. Turn on generative orchestration, test in the chat pane and publish to Teams. The integration is in preview.

Business users type a question in Teams, the Fabric data agent turns it into a read-only query against governed data, and the answer comes back in the chat. This guide covers the prerequisites, the setup steps, the authentication choice and the limits that decide a rollout.

## What is a Fabric data agent in Copilot Studio?

A Fabric data agent is a Fabric item that answers natural-language questions over your data. Inside Copilot Studio it acts as a **connected agent**: your custom agent hands data questions to it and uses the result in its reply.

According to Microsoft Learn, the data agent picks a source and generates the matching query language:

| Data source | Query the data agent generates |
|---|---|
| Lakehouse, warehouse | SQL (NL2SQL) |
| Power BI semantic model | DAX (NL2DAX) |
| KQL database | KQL (NL2KQL) |

Users don't write SQL, DAX or KQL themselves. The data agent supports up to five data sources in any combination, and it can also use mirrored databases and ontologies as sources. Copilot Studio adds the conversation layer, other knowledge sources, tools and the channel. For the Fabric side in detail, see [Fabric data agents: what they are and how to set one up](https://www.m365.fm/community/u/mirko-p/blog/fabric-data-agents-what-they-are-and-how-to-set-one-up/).

## What do you need before you connect Copilot Studio to Fabric?

You need a working, published data agent, the right capacity and licenses, and one account that can reach both products in the same tenant.

The Fabric documentation lists:

- A paid F2 or higher Fabric capacity, or Power BI Premium per capacity (P1 or higher) with Microsoft Fabric enabled.
- Cross-geo processing and cross-geo storing for AI enabled where the data agent tenant settings require it.
- At least one data source with data and read access to it.
- A Microsoft 365 Copilot license and a user license for each person who builds and manages custom agents.
- At least read access to the data agent, permission to create agents in Copilot Studio and access to the underlying data sources.

My rule of thumb: test the data agent inside Fabric until it answers your ten most common questions correctly. If it fails there, Copilot Studio won't fix it.

## How do you add a Fabric data agent to Copilot Studio?

Publish the data agent first, then add it from the **Agents** page of your Copilot Studio agent. The steps from Microsoft Learn:

1. In Fabric, publish the data agent with a rich, detailed description. Draft agents don't appear in Copilot Studio.
2. Go to copilotstudio.microsoft.com, select your environment, and open or create your custom agent.
3. Select **Agents** in the top pane, then **+ Add** (the Copilot Studio docs call this button **Add an agent**).
4. Under **Choose how you want to extend your agent**, select **Microsoft Fabric**.
5. Select an existing Fabric connection or **Create new connection**, then **Next**.
6. Pick the data agent from the list, select **Next**, adjust its description and select **Add agent**.
7. Open the connected data agent and choose **User authentication** or **Agent author authentication**.
8. In **Settings** under **Orchestration**, turn on generative orchestration.
9. Test in the built-in chat pane, then publish and add the **Teams and Microsoft 365 Copilot** channel under **Channels**.

The description matters. The main agent uses it to decide when to call the data agent. Make it specific, especially if other tools or agents cover similar topics.

## Which authentication mode should a Fabric data agent use?

Choose **User authentication** for anything with sensitive or role-filtered data. Microsoft states that Fabric data agents access data sources with the requesting user's identity and permissions, and that row-level and column-level security still apply on semantic models.

| Option | Who the query runs as | Fits when |
|---|---|---|
| User authentication | Each signed-in user | Data differs by role, region or department |
| Agent author authentication | The agent's author | Everyone may see the same data |

With user authentication, every user needs access to the data agent and its sources. Sharing the agent doesn't grant data access. If row-level security limits a sales rep to one region, the agent only returns that region's data.

My recommendation: use agent author authentication only for data you'd publish on an intranet page anyway. Otherwise every user sees whatever the author is allowed to see.

## Which channels support a Copilot Studio agent with Fabric data?

Teams is the only validated channel. The Fabric documentation says a custom agent with a connected Fabric data agent isn't currently supported in Microsoft 365 Copilot, and that it's only validated for Microsoft Teams. Other channels may also work but haven't been formally tested. The Copilot Studio page on connected agents adds that Fabric data agents don't currently function when the main agent is deployed to Microsoft Copilot.

The channel you add in Copilot Studio is called **Teams and Microsoft 365 Copilot**. Turning it on makes the agent available in Teams, but the Microsoft 365 Copilot side of that channel isn't supported with a connected Fabric data agent today.

If your goal is Microsoft 365 Copilot, skip Copilot Studio and publish the data agent to the Agent Store with **Publish to Agent Store**, as described in [Connect Microsoft 365 Copilot to a Fabric data agent](https://www.m365.fm/community/u/mirko-p/blog/connect-microsoft-365-copilot-to-fabric-data-agent/).

## What are the limits of a Copilot Studio Fabric data agent?

Most limits come from Fabric, a few from Copilot Studio.

- **Preview:** both the Fabric and Copilot Studio pages mark the feature as preview, which Microsoft doesn't intend for production use.
- **Read-only:** the data agent only generates read queries.
- **Result size:** responses are capped at 25 rows and 25 columns.
- **Language:** non-English languages aren't currently supported.
- **No redirect:** topics can't redirect to a Fabric data agent, and instructions can't reference it explicitly.
- **Region:** queries fail when the data source's capacity is in a different region than the data agent's capacity.
- **Data boundary:** responses may leave Fabric's compliance boundary or region and are handled under Copilot Studio's terms.

## How do you stop the agent from answering from the web?

Turn off the web settings in your Copilot Studio agent. **Use information from the web** on the **Generative AI** settings page (also shown as **Web Search** in the **Knowledge** section of the **Overview** page) lets the agent search public sites indexed by Bing. **Allow ungrounded responses** lets it answer from the model's general knowledge.

Microsoft notes that turning off ungrounded responses doesn't guarantee the model never mixes in general knowledge. Add a clear instruction to answer data questions only from the connected data agent, and test with questions outside your data. For more guardrails, see [Prevent prompt injection and data leakage in Copilot Studio agents](https://www.m365.fm/community/u/mirko-p/blog/prevent-prompt-injection-data-leakage-copilot-studio-agents/).

## Does a Fabric data agent replace SQL and analysts?

No. A Fabric data agent in Copilot Studio removes the need for business users to write queries for routine questions. Someone still has to model the data, write the data agent instructions, add example queries and check answers. Microsoft allows up to 100 example queries per data source, but not for Power BI semantic models. That curation is analyst work. My recommendation: start with one clean domain such as sales, let an analyst own the agent, and expand once answers hold up for a few weeks.

## Sources

- [Consume a data agent in Microsoft Copilot Studio (preview)](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-microsoft-copilot-studio)
- [Connect to a Microsoft Fabric Data agent (preview)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-fabric-data-agent)
- [Add other agents in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-add-other-agents)
- [Use a Fabric data agent in Microsoft 365 Copilot](https://learn.microsoft.com/en-us/fabric/data-science/data-agent-microsoft-365-copilot)
- [Fabric data agent concepts](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent)
- [Knowledge sources in Copilot Studio](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio)
