---
title: "Microsoft 365 Copilot Models: GPT-5, Claude and Auto Explained"
summary: "Microsoft 365 Copilot models: GPT models from Microsoft and OpenAI plus Anthropic Claude, picked per prompt by an Auto router. What users and admins control."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [copilot, gpt-5, claude, openai, eu-data-boundary, copilot-governance]
video: w62cgI0EY3U
video_title: "Microsoft Copilot & GPT-5: The Future of M365 Productivity"
video_date: 2026-11-01
keypoints:
  - "Microsoft Copilot uses several language models: GPT models operated by Microsoft (Azure OpenAI), GPT models operated by OpenAI, and Claude models from Anthropic."
  - "By default, Copilot uses a real-time router that picks the underlying model based on the prompt. Users can change this in the model selector."
  - "The documented modes are Auto, Quick response for routine questions and Think deeper for complex questions that need a reasoning model."
  - "Claude is on by default for most commercial tenants, off by default in the EU, EFTA and UK, and currently excluded from the EU Data Boundary (inclusion starts December 2026)."
  - "Admins turn Anthropic and OpenAI as subprocessors on or off under Copilot > Settings > AI providers operating as Microsoft subprocessors in the Microsoft 365 admin center."
  - "Data stored about user interactions with Copilot is encrypted and isn't used to train foundation models from Microsoft, Anthropic or OpenAI."
faq:
  - q: "Does Microsoft 365 Copilot still use GPT-5?"
    a: "Microsoft's current Learn pages don't name GPT-5 or any other model version for Copilot. They describe GPT models from Microsoft and OpenAI plus Claude models from Anthropic, chosen by a router, and say the options update as new models become available. Treat any fixed version number in older videos or posts as a snapshot."
  - q: "Can users choose Claude instead of GPT in Copilot?"
    a: "Yes, if the admin allows Anthropic for them. Microsoft Learn says users can select Claude in capabilities such as Edit with Copilot in Microsoft 365 apps and Researcher, and Copilot shows UI indicators when Claude models are in use. In Copilot Studio, the maker picks the model when creating the agent."
  - q: "What happens if I turn off OpenAI as a subprocessor?"
    a: "Copilot keeps working with GPT models. The setting only controls GPT models operated by OpenAI. GPT models operated by Microsoft through Azure OpenAI aren't affected and stay available regardless of this setting."
  - q: "How do I get a different answer from another model?"
    a: "Use the Regenerate action on a response. Microsoft's release notes from October 2026 describe the options Try Again and Switch Model, where Switch Model shows an answer from a different AI model."
  - q: "Will Microsoft tell admins when Copilot changes its models?"
    a: "Microsoft says it sends targeted Message center communications when a model change requires admin action, affects contractual, compliance, security, privacy or data processing commitments, or is a significant service change. Smaller model swaps behind the router may not be announced individually."
---

Microsoft 365 Copilot models are not one fixed GPT version. Copilot today combines GPT models operated by Microsoft (Azure OpenAI), GPT models operated by OpenAI and Claude models from Anthropic. A real-time router picks the model per prompt in Auto mode, and admins decide which providers users may reach.

That matters because a lot of content, including the video behind this article, still talks about "GPT-5 in Copilot" as if it were a single upgrade. Microsoft's current documentation describes a multi-model service where the model can change without anything changing for the user. This guide explains what is documented, what users can choose and what admins control.

## Which AI models does Microsoft 365 Copilot use?

Copilot uses a combination of large language models from three sources, matched to each feature by speed and capability. The transparency note lists them as examples:

- GPT models provided by Microsoft (Azure OpenAI Service)
- Claude Opus and Claude Sonnet models provided by Anthropic
- GPT models provided by OpenAI

The Anthropic subprocessor page also names newer Claude models, such as Fable 5.0 and 5.1, that can come with different or additional terms. Microsoft adds that it may deploy other models hosted and operated by Microsoft under the same data protection commitments. Anthropic and OpenAI act as subprocessors. Microsoft's Learn pages I read for this article, last updated in November 2026, don't name a specific GPT version such as GPT-5. They say the model options update as new models become available.

My rule of thumb: plan around capabilities and modes, not version numbers. A version you read about in a launch post can be replaced behind the router a few months later.

## Is Microsoft 365 Copilot still on GPT-5?

Microsoft doesn't say so on its current pages. The video presents GPT-5 as the upgrade that makes Copilot faster and more context-aware, but that framing describes one point in time. Today, Learn describes the [GPT-5](https://www.m365.fm/entity/gpt-5/) family only indirectly as "GPT models", next to Claude. The pages I read also don't use the label Smart mode. The current default is called Auto.

Some of the video's examples also go beyond what Microsoft documents. I found no Learn page saying Copilot hides low-priority mail from your inbox on its own or learns your tone across apps automatically. Check such claims against the product before you promise them to users.

## How does Copilot choose a model?

By default, Copilot uses a real-time router that adjusts the underlying model based on your prompt. Users can override this in the model selector. The architecture page documents three modes:

| Mode | What Copilot does | Good for |
|---|---|---|
| Auto | Copilot decides which model to use | Default for most work |
| Quick response | Uses a high-throughput model for quick, succinct answers | Routine questions, short rewrites |
| Think deeper | Uses a deeper reasoning model that plans, gathers context and checks its work | Complex analysis, open-ended questions |

The Regenerate action adds a second route. The October 2026 release notes describe Switch Model in Copilot on the web, which shows an answer from a different AI model for the same prompt.

My recommendation: leave Auto on for everyday work and teach people to use Think deeper only when the answer needs reasoning across several sources. Speed is a feature too, and the video's point about lag breaking concentration still holds.

The model is only one factor in answer quality. Grounding data, permissions and the prompt matter as much. I cover these in [what shapes a Copilot answer](https://www.m365.fm/community/u/mirko-p/blog/what-shapes-microsoft-copilot-answers-and-accuracy/).

## Can users choose Claude models in Copilot?

Yes, where the admin allows it. Microsoft Learn says users can select Claude in capabilities such as Edit with Copilot in Microsoft 365 apps and Researcher. In Microsoft Copilot (web, desktop and mobile), UI indicators show when [Claude](https://www.m365.fm/entity/claude/) models are in use. In Copilot Studio, makers pick the model when they create the agent.

Defaults depend on region:

| Provider | Default state | EU Data Boundary |
|---|---|---|
| GPT models operated by Microsoft (Azure OpenAI) | Always available, not affected by the subprocessor setting | Hosted and operated by Microsoft, data doesn't leave Microsoft |
| GPT models operated by OpenAI | Enabled for eligible commercial customers since July 24, 2026 | Included, except as noted in EU Data Boundary documentation |
| Anthropic Claude | On for most commercial customers, off by default in EU, EFTA and UK | Currently excluded, coming into the boundary starting December 2026 |

OpenAI-operated models aren't available in government clouds (GCC, GCC High, DoD) or sovereign clouds. Claude models aren't available in GCC High, DoD or other sovereign clouds either, but since July 22, 2026 a setting allows non-federal GCC customers to use them.

## How do admins control which models Copilot uses?

Admins control model providers in the Microsoft 365 admin center under **Copilot > Settings > View all > AI providers operating as Microsoft subprocessors**. The task requires the AI Administrator or Global Administrator role.

- **Anthropic:** select Anthropic, save, then choose which users or groups can access Anthropic models. Where it is on by default, select Disable Anthropic as a Microsoft subprocessor to turn it off.
- **OpenAI:** select OpenAI, then choose All users, specific users and groups, or No users.

Two details are easy to miss. First, turning off OpenAI doesn't turn off GPT in Copilot. It only blocks GPT models operated by OpenAI, while Microsoft-operated GPT models stay available. Second, Anthropic models with data retention are off by default for all scenarios and have extra controls.

The Anthropic setting also changes on December 9, 2026. The option **All users for Microsoft 365 apps only** (Claude only in Copilot in Word, Excel and PowerPoint) goes away. Tenants that selected it, or never made a selection, move to **All users**. Tenants with **No users** or specific users and groups keep their choice. Microsoft recommends checking the setting before that date and points to a Message center post from November 9, 2026 titled "Action may be required: Claude models in Microsoft Copilot".

For EU tenants, the [EU Data Boundary](https://www.m365.fm/entity/eu-data-boundary/) is the deciding factor. Since April 3, 2026, admins in EU/EFTA and the UK have had a setting to make Anthropic the default model for Copilot in Microsoft 365 apps. Claude models are currently excluded from the EU Data Boundary. Microsoft says they start coming into the boundary in December 2026, so check the current status before your privacy team signs off.

## Does the model choice affect Copilot data protection?

It doesn't change the training rule, but it can change where data is processed and who stores it. Microsoft says data stored about user interactions with Copilot is encrypted and isn't used to train foundation models from Microsoft, Anthropic or OpenAI. Anthropic operates under Microsoft's Enterprise data protection. The exception is Anthropic models with data retention: Anthropic stores most inputs and outputs for up to 30 days, outside your Microsoft Product Terms and DPA, which is why admins must opt in to them explicitly. Microsoft says Anthropic doesn't use this retained data for model training without your express permission. What changes by provider is processing location, which is why the EU Data Boundary column in the table above matters more than the model name. For where prompts and responses are stored, see [Copilot data retention, residency and storage](https://www.m365.fm/community/u/mirko-p/blog/copilot-data-retention-residency-and-storage-explained/).

If you are comparing Copilot with a standalone chatbot, my [Copilot vs ChatGPT Enterprise guide](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-vs-chatgpt-enterprise-how-to-decide/) covers grounding and licensing.

## My take

The GPT-5 story was really about a router, not a single model. Microsoft now routes between GPT and Claude, and the version behind Auto will keep moving. For admins, the useful work is deciding which providers each group may use, documenting the EU Data Boundary decision and watching the Message center for model changes that need action.

## Sources

- [Microsoft 365 Copilot transparency note, Microsoft Learn](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-transparency-note)
- [Microsoft Copilot architecture, Microsoft Learn](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-architecture)
- [Understanding AI functionality and models in Microsoft Online Services, Microsoft Learn](https://learn.microsoft.com/en-us/copilot/plan/ai-models-overview)
- [Claude models from Anthropic in Microsoft Online Services, Microsoft Learn](https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor)
- [Enable Claude models only for Copilot experiences in Microsoft 365 apps, Microsoft Learn](https://learn.microsoft.com/en-us/copilot/implement/copilot-anthropic-apps)
- [OpenAI as a subprocessor in Microsoft Online Services, Microsoft Learn](https://learn.microsoft.com/en-us/copilot/implement/openai-subprocessor)
- [Microsoft 365 Copilot release notes, Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes)
