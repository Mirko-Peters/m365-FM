---
title: "How Large Language Models Work: Tokens, Prediction, Grounding"
summary: "How large language models work: text becomes tokens, a transformer predicts the next token in a loop, and grounding data keeps Copilot answers close to facts."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [large-language-model, ai-hallucination, context-window, copilot-grounding, copilot, generative-ai]
video: mNPPvMFM5QQ
video_title: "How Large Language Models Actually Work: The Magic Behind AI"
video_date: 2026-12-12
keypoints:
  - "A large language model (LLM) generates text by predicting the most probable next token, adding it to the sequence and repeating until the answer ends."
  - "Tokens are words, sub-words, punctuation or character sequences. GPT models use a subword method called Byte-Pair Encoding (BPE)."
  - "LLMs use the transformer architecture, in which an attention mechanism weighs how strongly each token is influenced by the tokens around it."
  - "The context window is the maximum number of tokens a model handles per request, usually shared between input and output."
  - "Grounding data placed in the prompt is one of the most effective ways to get reliable answers, but it does not guarantee correct output."
  - "Microsoft states that prompts, responses and data accessed through Microsoft Graph aren't used to train foundation LLMs, including those used by Microsoft Copilot."
faq:
  - q: "Does an LLM look up answers in a database?"
    a: "No. A bare model has no lookup step. It produces the text that is most likely to follow your prompt, based on patterns learned in training. Products such as Microsoft 365 Copilot add a retrieval step that fetches your documents or web results and places them in the prompt before the model runs."
  - q: "Why does the same prompt give different answers?"
    a: "Generation is based on probabilities, and sampling settings control how much randomness is allowed. In Azure OpenAI, temperature can be set between 0 and 2. Lower values such as 0.2 give more focused output, higher values such as 0.7 give more varied responses."
  - q: "Does Microsoft 365 Copilot train the model on my company's data?"
    a: "No. Microsoft states that prompts, responses and data accessed through Microsoft Graph aren't used to train foundation LLMs, including those used by Microsoft Copilot. Your data is used at request time as grounding, not baked into the model."
  - q: "Can an LLM remember my previous chat?"
    a: "The model itself does not keep memory between requests. Each request is built from what fits in the context window. If a product appears to remember, the product is storing earlier content and sending it back with the new prompt."
  - q: "Why do LLM services charge by tokens?"
    a: "Processing cost depends on how much text the model reads and writes. Microsoft's .NET AI documentation notes that generative AI services often use token-based pricing, with cost depending on input and output tokens, and that input and output prices can differ."
---

Large language models work by predicting text one token at a time. A large language model (LLM) splits your prompt into tokens, runs them through a transformer network that weighs how the tokens relate to each other, picks the most probable next token, appends it and repeats until the answer is finished. It is a prediction engine, not a database of facts.

## What is a large language model?

A large language model is a neural network trained on large volumes of text to generate completions based on prompts. The model is the engine; ChatGPT and Microsoft 365 Copilot are front ends that send your text to a model and return its output.

Microsoft's prompt engineering guidance describes the core behavior: GPT models "attempt to produce the next series of words that are most likely to follow from the previous text." The model has no separate question-and-answer routine. An answer is simply the most likely text to follow a question. See the [large language model entity page](https://www.m365.fm/entity/large-language-model/) for related topics.

## How do large language models work step by step?

Every answer runs through four stages: tokenize, embed, apply attention and predict.

1. **Tokenize.** The text is split into tokens. A token can be a word, a sub-word (like "un" in "unbelievable"), punctuation or a common character sequence. Each unique token gets an ID number, and the set of known tokens is the model's vocabulary.
2. **Embed.** Each token is turned into a vector, a list of numbers. Training adjusts these vectors so that tokens with related meaning end up close together. Microsoft Learn notes that real transformers produce embeddings with thousands of elements.
3. **Apply attention.** A transformer is the neural network architecture behind modern LLMs. It was introduced in the paper "Attention Is All You Need". Its attention mechanism examines each token and decides how much the surrounding tokens influence it. In "I heard a dog bark", the tokens "heard" and "dog" get more weight for "bark" than "I" or "a".
4. **Predict and repeat.** The model calculates the most probable next token, adds it to the sequence and runs again. This loop continues until the model predicts that the sequence has ended.

| Stage | What happens | Result |
|---|---|---|
| Tokenize | Text is split into tokens, each with an ID number | A sequence of token IDs |
| Embed | Each token becomes a vector of numbers | Vectors with thousands of elements |
| Apply attention | Each token is weighed against the tokens around it | Context-aware token representations |
| Predict and repeat | The most probable next token is appended, then the loop repeats | The generated answer, one token at a time |

### What is a token in an LLM?

A token is the unit of text a model reads and writes. Microsoft's .NET AI documentation lists word, character and subword tokenization, and states that GPT models use a subword method called Byte-Pair Encoding (BPE).

### How does an LLM learn during training?

The model is trained on text where the full sequence is already known. It ignores the tokens after the current position (Microsoft Learn calls this masked attention) and learns to predict them.

The result is not a list of rules or facts. It is a statistical model of which tokens tend to follow which. Patterns that appear constantly, like grammar, are learned well. Details that appear rarely in the training text are learned poorly, and that matters for accuracy.

## What is the context window, and why does it matter?

The context window is the maximum number of tokens a model can process in one request. Microsoft documents it as a combined limit that often covers input and output tokens together.

Practical consequences:

- A very long document may not fit, so the tool trims, summarizes or asks you to narrow the request.
- No memory persists between requests. If a chat "remembers", the product resends earlier content inside the window. See the [context window entity page](https://www.m365.fm/entity/context-window/) for details.

## Why do large language models hallucinate?

LLMs hallucinate because they always produce the most likely text, whether or not they have reliable information. A hallucination is output that sounds plausible but is false. The model has no built-in signal that separates a learned fact from a guess, so both sound equally confident.

Microsoft states that responses from generative AI "aren't guaranteed to be 100% factual," so users should review output before sending it to others.

| Technique | What it does | Limit |
|---|---|---|
| Grounding data in the prompt | Gives the model the source text to answer from | Only as good as the retrieved content |
| Ask for citations | Forces a second, checkable claim | Citations can also be wrong |
| Give the model an "out" | For example, "respond with 'not found' if the answer isn't present" | Reduces, does not prevent, guesses |
| Lower temperature (0 to 2 scale in Azure OpenAI) | Makes output more focused and less random | Does not make wrong facts right |
| Human review | Catches errors before they spread | Costs time on every output |

My rule of thumb: the more specific or unusual a detail (a date, a number, a name, a license term), the more it needs a check against a source.

## How does Microsoft 365 Copilot use large language models?

Microsoft 365 Copilot combines an LLM with grounding and permission checks. Microsoft describes every Copilot experience as powered by three things: LLMs for language understanding and generation, grounding in web or organizational data (Microsoft Graph and Work IQ), and access scoped by user permissions.

Grounding is retrieval-augmented generation (RAG) in practice: relevant content is fetched and placed in the context window, so the model answers from your data without being retrained. For the mechanics, see [What is RAG? Retrieval augmented generation in Azure and Copilot](https://www.m365.fm/community/u/mirko-p/blog/what-is-rag-azure-foundry-iq-copilot/).

Three facts that follow from the LLM design:

- **It sees only what you can see.** Copilot only surfaces organizational data to which the user has at least view permissions.
- **Your data does not train the model.** Prompts, responses and data accessed through Microsoft Graph aren't used to train foundation LLMs.
- **It uses more than one model.** By default, a real-time router picks the model based on your prompt: a high-throughput model for routine questions, a deeper reasoning model for complex ones. More in [Microsoft 365 Copilot models: GPT-5, Claude and Auto](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-models-gpt-5-claude-auto/).

## What should users do differently once they understand LLMs?

Treat output as a draft, write specific prompts and hand the model the right source material.

- **Be specific.** The model guesses what you meant. Name the audience, length and format.
- **Point it at the files.** A question about your project without the project documents in context gets a generic answer.
- **Verify what matters.** Confidence is a writing style, not evidence.

For what influences answer quality in practice, read [How accurate is Microsoft Copilot?](https://www.m365.fm/community/u/mirko-p/blog/what-shapes-microsoft-copilot-answers-and-accuracy/).

## Sources

- [Large language models (LLMs), Microsoft Learn training](https://learn.microsoft.com/en-us/training/modules/fundamentals-generative-ai/3-language-models)
- [Understand tokens, .NET AI documentation](https://learn.microsoft.com/en-us/dotnet/ai/conceptual/understanding-tokens)
- [Prompt engineering techniques, Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/prompt-engineering)
- [Data, privacy and security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [Microsoft 365 Copilot overview](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-overview)
- [Attention Is All You Need (linked from Microsoft Learn)](https://arxiv.org/abs/1706.03762)
