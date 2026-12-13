---
title: "Voice RAG With Azure AI Search: Build a Secure Voice Copilot"
summary: "Voice RAG with Azure AI Search: connect the Azure OpenAI Realtime API to your index through a middle tier that runs search, keeps keys and trims results."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [rag, azure-ai-search, azure-openai, hybrid-search, managed-identity, confidential-computing]
video: qhqTHIccPEU
video_title: "Stop Typing to Copilot: Why Your Thumbs are Throttling AI"
video_date: 2026-12-04
keypoints:
  - "Voice RAG combines a speech-to-speech model such as gpt-realtime with retrieval from Azure AI Search, so spoken answers are grounded in your own documents."
  - "The Realtime API supports function calling through a tools property, which lets the model ask for a search instead of answering from memory."
  - "Microsoft's VoiceRAG sample puts a middle tier between browser and model that runs the search and report_grounding tools and holds all credentials."
  - "Microsoft lists WebRTC (about 100 ms) for client-side audio and WebSocket (about 200 ms) for server-to-server connections."
  - "Realtime sessions have a maximum duration of 60 minutes, so long conversations need reconnect logic."
  - "Azure AI Search can trim results per user with security filters or native ACL and RBAC filtering through the x-ms-query-source-authorization header."
faq:
  - q: "Can I use Copilot Studio instead of building a custom voice RAG app?"
    a: "For many internal knowledge scenarios, yes, and it is less work. A custom voice RAG app makes sense when you need full control over latency, the voice experience, the retrieval logic or logging. Pick Copilot Studio first if a typed or Teams-based agent already meets the need."
  - q: "Does the browser need my Azure OpenAI key for a WebRTC connection?"
    a: "No. Microsoft's WebRTC guide has the browser call your own token service, which requests an ephemeral token from the realtime client_secrets endpoint with a key or Microsoft Entra ID. The more secure option proxies the SDP negotiation through that service so the browser never sees the token at all."
  - q: "Which Azure AI Search setup works best for spoken questions?"
    a: "Hybrid search with semantic ranking is a good default. Spoken questions are often phrased differently from document wording, which vector queries handle, while exact terms such as policy numbers still need full-text matching. Hybrid search runs both in one request and merges results with Reciprocal Rank Fusion."
  - q: "What happens when a user interrupts the voice answer?"
    a: "The client can send response.cancel to stop the answer and conversation.item.truncate to cut audio that was not played yet. Truncating also removes the matching server-side transcript, so the model does not keep context the user never heard."
  - q: "Does voice RAG replace Microsoft 365 Copilot?"
    a: "No. Microsoft 365 Copilot grounds on Microsoft Graph content with its own permissions model. Voice RAG is a custom Azure pattern for a defined knowledge base you index yourself, such as an HR handbook or product manuals."
---

Voice RAG with Azure AI Search is an application pattern in which a speech-to-speech model from the Azure OpenAI Realtime API answers spoken questions using documents retrieved from your own search index. A middle tier sits between the user and the model, runs the search as a tool call, keeps credentials on the server and enforces who may see which content.

The hard part of a voice assistant is not speech. It is wrong answers. A voice interface makes that worse, because a spoken answer sounds confident and leaves no text to check. This guide shows the architecture Microsoft documents for grounded voice answers and the decisions that make it safe enough for HR, IT or legal content.

## What is voice RAG?

Voice RAG is retrieval-augmented generation with audio in and audio out. The user speaks, the model decides it needs facts, calls a search tool, receives passages from Azure AI Search and answers aloud from those passages.

Two building blocks make this work:

- **Realtime API:** Microsoft lists models such as `gpt-realtime`, `gpt-realtime-mini` and newer versions like `gpt-realtime-2.1` for realtime audio. They are available for global deployments. The original VoiceRAG sample was built on `gpt-4o-realtime-preview`, so check the current model list before you deploy.
- **Tools:** the Realtime API lets you define tools in the session configuration "to enable the server to call out to external services or functions to enrich the conversation." Retrieval is one of those tools.

Without retrieval, a realtime model answers from training data. For a policy question, that is the fastest way to get a fluent, wrong answer.

## How do you build voice RAG with Azure AI Search?

Build it in four layers: an indexed knowledge base, a realtime model deployment, a middle tier that owns tools and credentials, and a thin client that only handles audio.

| Layer | Azure component | Job in voice RAG |
|---|---|---|
| Knowledge base | Azure AI Search index | Returns passages for the question, trimmed per user |
| Model | Azure OpenAI realtime deployment | Listens, calls the search tool, answers aloud |
| Middle tier | Your backend, such as the VoiceRAG `RTMiddleTier` | Runs tools, holds credentials, logs calls |
| Client | Browser or mobile app | Captures the microphone and plays audio |

1. **Index the content.** Load documents into Azure Blob Storage or another supported source and build an index in [Azure AI Search](https://www.m365.fm/entity/azure-ai-search/) with integrated vectorization. Hybrid search is "a single query request configured for both full-text and vector queries," merged with Reciprocal Rank Fusion; semantic ranking is optional on top.
2. **Deploy a realtime model** in Azure OpenAI and configure turn detection. Server VAD is the default and "automatically chunks the audio based on periods of silence"; semantic VAD scores how likely it is that the user has finished speaking and waits longer when that probability is low.
3. **Build the middle tier.** Microsoft's VoiceRAG sample uses an `RTMiddleTier` object in a Python backend. It registers two tools: `search` queries the knowledge base, and `report_grounding` reports which sources the answer actually used, so the app can show citations.
4. **Connect the front end.** The client captures the microphone and plays audio back. It never holds search or model keys.

My rule of thumb: if you cannot show the user which document an answer came from, the voice app is not ready for policy content. The `report_grounding` tool exists for exactly this.

For retrieval tuning, the same rules as text RAG apply. See [how to improve RAG accuracy with chunking and retrieval](https://www.m365.fm/community/u/mirko-p/blog/improve-rag-accuracy-azure-chunking-retrieval/) and [hybrid search vs. vector search in Azure AI Search](https://www.m365.fm/community/u/mirko-p/blog/azure-ai-search-hybrid-search-vs-vector-search/).

## Why does voice RAG need a middle tier?

The middle tier is where security lives. It keeps keys and search configuration off the device, decides which index a user may query, and is the one place you can log tool calls and answers.

In the VoiceRAG sample, local runs use your Entra identity and deployed runs use a [managed identity](https://www.m365.fm/entity/managed-identity/) when no keys are set. For production, Microsoft recommends Microsoft Entra ID over API keys for the Realtime API.

The middle tier also stops a common mistake: giving a client app direct access to the index. If the browser builds the search query, a curious user can change it. If the server builds it, the server decides the filter.

## WebRTC or WebSocket for the realtime connection?

Use WebRTC for browser and mobile clients and WebSocket between your backend and the model. Microsoft compares the options as follows:

| Connection | Typical use | Latency (Microsoft) | Auth pattern for voice RAG |
|---|---|---|---|
| WebRTC | Web apps, mobile apps, browser experiences | About 100 ms | Browser gets an ephemeral token from your token service, or the service proxies SDP so the browser sees no token |
| WebSocket | Backend services, custom middleware | About 200 ms | Middle tier connects with Microsoft Entra ID or a key held server-side |
| SIP | Call centers, IVR, phone apps | Varies | Telephony integration |

My recommendation: start with the WebSocket relay pattern from the VoiceRAG sample, because every tool call passes through your code. Move to WebRTC with a server-proxied SDP negotiation when latency matters more and your token service is properly protected. Microsoft's WebRTC sample exposes a `/token` route without its own access control, so add authentication before you use it beyond a demo.

## How do you keep spoken answers permission-aware?

Trim results in Azure AI Search before they reach the model. A model cannot leak a passage it never receives.

Azure AI Search offers several approaches:

- **Security filters** (generally available): the application passes a user or group identity as a string that filters out non-matching documents.
- **Native ACL and RBAC filtering** for ADLS Gen2 and Blob containers, plus **SharePoint in Microsoft 365 ACL** ingestion: both are generally available in REST API version `2026-10-01`. The middle tier passes the user's token in the `x-ms-query-source-authorization` header.
- **Microsoft Purview sensitivity label enforcement**: still in preview and limited to single-tenant scenarios.

This is why the middle tier must act on behalf of the signed-in user and not with one shared identity for everyone. If every query runs as the app, every user hears what the app can read. For the Purview side of AI governance, see [Purview DSPM for AI](https://www.m365.fm/community/u/mirko-p/blog/purview-dspm-for-ai-secure-prompts-and-grounding-data/).

For data-in-use protection, Azure AI Search offers a **Confidential** compute type that processes data in a hardware-based trusted execution environment. Microsoft lists a 10% surcharge, limited regional availability and restricted features, and recommends it only for advanced privacy or regulatory requirements.

## Which limits shape a voice RAG design?

Three limits matter most in practice:

- **Session length:** realtime sessions last at most 60 minutes. Plan reconnects and keep conversation state in the middle tier.
- **Audio quotas:** Microsoft states the Realtime API has specific rate limits for audio tokens and concurrent sessions. Load test with realistic concurrent users.
- **Power Platform requests:** if a Power Apps or Power Automate front end handles every turn, most paid Power Platform licenses get 40,000 requests per user per 24 hours, while Microsoft 365 licenses with Power Platform access get 6,000. A voice loop with many short turns uses that up quickly.

In short: let Power Platform start the conversation and display results, and let Azure carry the audio stream and the retrieval.

## Sources

- https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/realtime-audio
- https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/realtime-audio-webrtc
- https://github.com/Azure-Samples/aisearch-openai-rag-audio
- https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview
- https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview
- https://learn.microsoft.com/en-us/azure/search/search-create-service-portal
- https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations
