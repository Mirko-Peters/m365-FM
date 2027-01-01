---
title: "Voice Live API vs Realtime API: Which One Should You Use?"
summary: "Voice Live API vs Realtime API: choose Voice Live for a managed Azure voice pipeline, and the GPT Realtime API for direct control of an OpenAI audio model."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [azure-ai-speech, azure-openai, microsoft-foundry, foundry-agent-service, foundry-iq]
video: smAUnSko_mg
video_title: "Stop Typing to AI: Why Voice is the Future of Microsoft Copilot"
video_date: 2027-01-01
keypoints:
  - "Voice Live API is a managed Azure speech-to-speech layer that runs realtime models or combines text models with Azure speech to text and text to speech."
  - "The GPT Realtime API connects an app directly to an OpenAI realtime model that you deploy in Microsoft Foundry."
  - "Voice Live uses the same events as the Azure OpenAI Realtime API unless Microsoft notes otherwise, so much of the client logic carries over."
  - "Azure semantic turn detection, deep noise suppression and server echo cancellation are Voice Live session settings."
  - "Both APIs limit a session to 60 minutes, so long conversations need reconnect logic either way."
  - "Microsoft lists March 2, 2027 as the retirement date for gpt-realtime version 2025-08-28, with gpt-realtime-2.1 as the replacement."
faq:
  - q: "Can I use my own model deployment with Voice Live?"
    a: "Yes, through bring your own model (BYOM). Microsoft's FAQ labels it preview, while the BYOM guide marks only the Anthropic Claude mode as preview, so check the status of your mode. It needs a Microsoft Foundry resource, because Azure Speech resources don't support it. Microsoft also points to it when you need custom content filtering, since the built-in filter can't be changed for direct connections that use managed models."
  - q: "Is GPT-Live the same as gpt-realtime?"
    a: "No. GPT-Live is a separate full-duplex voice model that listens and speaks at the same time and hands tool calls and deeper reasoning to another model. Voice Live offers it in public preview through its own endpoint. Microsoft doesn't recommend the preview for production workloads."
  - q: "Can I use a custom brand voice with a GPT realtime model?"
    a: "Yes, through Voice Live. Its model list says the GPT realtime models support Azure text to speech voices, including custom voice. Access to custom voice is limited by eligibility and usage criteria, and training and hosting are billed separately."
  - q: "Does Voice Live support MCP tools?"
    a: "Yes, with limits. Microsoft's FAQ says MCP works when you connect to a model, except for Phi models, and with new Foundry agents. It doesn't work with Foundry (classic) agents. The GPT Realtime API also accepts MCP servers in its session tools."
  - q: "Which SDKs are available for Voice Live?"
    a: "Microsoft lists Voice Live SDKs for Python and C#, plus Java and JavaScript/TypeScript in preview. You can also connect over WebSocket without an SDK, because the API uses JSON events that largely match the Azure OpenAI Realtime API."
---

Voice Live API vs Realtime API comes down to managed versus direct. Choose Voice Live for most new custom voice apps on Azure that need noise handling, many languages, Azure voices or a choice of models. Choose the GPT Realtime API when you want a direct connection to an OpenAI audio model and will build the surrounding speech features yourself.

## What is the difference between Voice Live API and Realtime API?

Voice Live API is a managed voice layer, while the GPT Realtime API is direct access to a model. Both stream audio in and out, and both support function calling.

- **GPT Realtime API** (Azure OpenAI Realtime API) connects your app to a realtime model deployment, such as `gpt-realtime-2.1`.
- **Voice Live API** is part of [Azure Speech](https://www.m365.fm/entity/azure-ai-speech/) in Foundry Tools. It can run a GPT realtime model, or place Azure speech to text and text to speech around a text model such as `gpt-5.4`.

The same GPT realtime model family is available through both APIs.

## Voice Live API vs Realtime API: how do they compare?

Voice Live covers more of the speech pipeline, while the Realtime API leaves more to you.

| Criterion | Voice Live API | GPT Realtime API |
|---|---|---|
| Models | GPT realtime, GPT-6 and GPT-5 families, GPT-4.1, Phi (preview) and others | OpenAI realtime models only |
| Model deployment | Managed by the service, or bring your own model | You deploy the model |
| Voices | Native model voices, 600+ Azure voices, custom voice | Built-in OpenAI voices, such as `marin` and `cedar` |
| Turn detection | Server VAD, Azure semantic VAD (all models), semantic VAD (GPT realtime models only) | Server VAD, semantic VAD |
| Noise handling | Azure deep noise suppression and server echo cancellation | `near_field` and `far_field` noise reduction |
| Avatar | Integrated, standard or custom | Not in Microsoft's Realtime API guide |
| Connections | WebSocket, WebRTC, SIP (preview) | WebSocket, WebRTC, SIP |
| Foundry Agent Service | Built-in integration | You write the integration |
| Session limit | 60 minutes | 60 minutes |
| Billing | Tokens, by Pro, Standard or Lite tier | Tokens of your deployment |

VAD means voice activity detection: the logic that decides when a user has started or finished speaking.

## When should you use the Voice Live API?

Use Voice Live when real-world audio and a fast start matter more than control over each component:

1. **Noisy rooms or open speakers.** Microsoft describes Azure semantic VAD as more noise robust than basic server VAD. Echo cancellation removes the agent's own voice from the microphone signal.
2. **Many languages or a brand voice.** Microsoft's FAQ lists 146 input languages and locales, and custom voices are supported.
3. **An existing Foundry text agent.** Voice Live can connect to the agent instead of a model. The agent then holds the instructions, not the session. See [Foundry Agent Service: agent types and costs](https://www.m365.fm/community/u/mirko-p/blog/foundry-agent-service-what-it-is-agent-types-costs/).

Building a new agent inside Foundry Agent Service? Microsoft suggests starting with [Foundry voice agents](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate-from-voice-live), a third option with built-in telephony and voice tracing. There, it recommends realtime models for natural turn-taking and text models for specific reasoning.

## When is the GPT Realtime API the better choice?

Use it when an OpenAI realtime model already covers your needs:

- You already run a working Realtime API app with clean headset or phone audio.
- You want to connect straight to your own model deployment.
- You connect phone calls over SIP, which is still labeled preview in Voice Live but not on the Realtime API page.

My recommendation: between these two APIs, start with Voice Live for a custom app. Choose the Realtime API only if you can name the control you would lose. Test both with recordings from your real environment.

## Which realtime model should you use in 2027?

Plan new projects around `gpt-realtime-2.1` or `gpt-realtime-2.1-mini`. The video mentions the GPT-4o real-time API, but Microsoft's Realtime API page no longer lists a GPT-4o realtime model.

Microsoft's retirement schedule for Foundry deployments, updated December 16, 2026, shows:

| Model and version | Retirement date | Replacement |
|---|---|---|
| `gpt-realtime-2` (2026-05-06, preview) | January 20, 2027 | `gpt-realtime-2.1` |
| `gpt-realtime` (2025-08-28) | March 2, 2027 | `gpt-realtime-2.1` |
| `gpt-realtime-mini` (2025-10-06) | April 6, 2027 | `gpt-realtime-2.1-mini` |
| `gpt-realtime-mini` (2025-12-15) | June 15, 2027 | `gpt-realtime-2.1-mini` |

The schedule had no row for `gpt-realtime-1.5`, `gpt-realtime-2.1` or `gpt-realtime-2.1-mini` at that point. The Voice Live overview gives no separate dates.

## How do Voice Live and Realtime API pricing differ?

The Realtime API bills input, cached input and output tokens for the model you deploy, with image input billed separately. Voice Live bills by tokens in three tiers, set by your model:

- **Pro:** for example `gpt-realtime-2.1` and `gpt-5.4`
- **Standard:** for example `gpt-realtime-2.1-mini` and `gpt-5-mini`
- **Lite:** for example `gpt-5-nano` and `phi4-mm-realtime`

Microsoft estimates about 10 input tokens and 20 output tokens per second of audio for Azure OpenAI models in Voice Live. Cached audio and text inputs, including the prompt and conversation context, are also charged. Standard avatars cost extra, as do training and hosting for custom speech, voices and avatars.

Voice Live has a default quota of 100,000 tokens per minute and 100 new connections per minute per Standard resource. Realtime API quotas depend on model and tier: Microsoft lists 200 requests and 100,000 tokens per minute for `gpt-realtime` in Tier 1.

## What do security and company data need in each API?

Use Microsoft Entra ID, which Microsoft recommends for both APIs and Voice Live requires for Foundry agents: API keys don't work there. Keep other keys on the server.

- **Roles:** Voice Live needs `Cognitive Services User` and `Foundry User`. The Realtime API needs `Cognitive Services OpenAI User`.
- **Browser clients:** Use WebRTC, the recommended transport, but keep resource credentials on the backend.
- **Data location:** Check the processing scope of the model. Voice Live offers `gpt-realtime-2.1` in global, data zone and regional variants, while its WebRTC page says WebRTC currently uses global standard deployments.
- **Compliance:** The video says DLP, role-based access and confidential computing cover every syllable. Don't assume that for a custom app; verify each control.
- **Company knowledge:** With either API, use function calling and run the search on your backend with the user's permissions. The video uses Azure AI Search, renamed [Foundry IQ](https://www.m365.fm/entity/foundry-iq/) in November 2026. See [voice RAG with Azure AI Search](https://www.m365.fm/community/u/mirko-p/blog/voice-rag-azure-ai-search-realtime-api/).

## Can you move from the Realtime API to Voice Live?

Yes. Voice Live uses the same events as the Azure OpenAI Realtime API unless Microsoft notes otherwise, so much of your client code carries over.

My migration order: change the endpoint and authentication first, run your existing tests, then turn on Azure semantic VAD, noise suppression and echo cancellation one at a time.

## Sources

- [Microsoft Learn: Voice Live API overview](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live)
- [Microsoft Learn: How to use the Voice Live API](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-how-to)
- [Microsoft Learn: Voice Live FAQ](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-faq)
- [Microsoft Learn: Voice Live with Foundry Agent Service](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/voice-live-agents-quickstart)
- [Microsoft Learn: Voice Live API with WebRTC](https://learn.microsoft.com/en-za/Azure/ai-services/speech-service/voice-live-webrtc)
- [Microsoft Learn: Use GPT-Live with the Voice Live API](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-voice-live-gpt-live)
- [Microsoft Learn: Azure Speech quotas and limits](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/speech-services-quotas-and-limits)
- [Microsoft Learn: Use the GPT Realtime API](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/realtime-audio)
- [Microsoft Learn: GPT Realtime 2.1 overview](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/realtime-2)
- [Microsoft Learn: Create a realtime client secret (session settings)](https://learn.microsoft.com/en-us/azure/foundry/reference/rest/realtime-create-realtime-client-secret)
- [Microsoft Learn: Azure OpenAI quotas and limits](https://learn.microsoft.com/en-us/azure/foundry/openai/quotas-limits)
- [Microsoft Learn: Bring your own model with Voice Live](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-bring-your-own-model)
- [Microsoft Learn: Model retirement schedule](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-retirement-schedule)
- [Microsoft Learn: Speech and language models for Foundry voice agents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/voice-agent-models)
- [Microsoft Learn: What's new in Foundry IQ (Azure AI Search)](https://learn.microsoft.com/en-us/azure/search/whats-new)
