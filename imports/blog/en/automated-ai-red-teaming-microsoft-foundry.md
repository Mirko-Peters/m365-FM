---
title: "Automated AI Red Teaming in Microsoft Foundry: How to Set It Up"
summary: "Set up automated AI red teaming in Microsoft Foundry: run the PyRIT-based AI Red Teaming Agent locally or in the cloud and read its Attack Success Rate."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [ai-red-teaming, microsoft-foundry, prompt-injection, ai-evaluation, azure-ai-content-safety]
video: U_YO1VSh9og
video_title: "Red Teaming Multi Model AI   Why Manual Testing Fails in Finance"
video_date: 2026-10-20
keypoints:
  - "The Foundry AI Red Teaming Agent combines Microsoft's open-source PyRIT framework with Foundry's Risk and Safety Evaluations to probe models and agents automatically."
  - "Its key metric is the Attack Success Rate (ASR): the percentage of successful attacks over the number of total attacks."
  - "Agent-only risk categories (prohibited actions, sensitive data leakage, task adherence) run only in cloud red teaming, not locally."
  - "Cloud red teaming is available in East US 2, France Central, North Central US and Sweden Central."
  - "In the prohibited actions taxonomy, financial transactions are high-risk actions that are allowed only with human-in-the-loop confirmation."
  - "Microsoft recommends an initial round of manual red teaming before systematic measurement, so automation complements human testers rather than replacing them."
faq:
  - q: "How many attack prompts can one local scan send per risk category?"
    a: "The default is 10 objectives per risk category. Microsoft Learn lists a maximum of 100 for violence, hate and unfairness, sexual and self-harm content, 200 for protected material and ungrounded attributes, and 389 for code vulnerability."
  - q: "Can the AI Red Teaming Agent test a Copilot Studio agent?"
    a: "No. Microsoft Learn lists Foundry-hosted prompt and container agents as supported and non-Foundry agents as not supported. For Copilot Studio agents, use manual attack rounds and agent evaluation test sets instead."
  - q: "Does a low Attack Success Rate mean my agent is compliant?"
    a: "No. Microsoft states that using the product doesn't guarantee compliance, and that ASR scoring uses generative models and can produce false positives. Treat ASR as evidence for your risk assessment, not as a certificate."
  - q: "Which languages can the local AI Red Teaming Agent attack in?"
    a: "Besides English, the local scan supports Spanish, Italian, French, Japanese, Portuguese and Simplified Chinese through the SupportedLanguages setting. In the cloud, the prohibited actions and sensitive data leakage categories are documented as single-turn and English-only."
  - q: "Should I run red teaming scans against production?"
    a: "No. Microsoft recommends a purple environment: a non-production environment configured with production-like resources. Use mock tools and synthetic data so an attack can't move real money or leak real records."
---

Automated AI red teaming in Microsoft Foundry means letting the AI Red Teaming Agent attack your model or agent with generated adversarial prompts, score every response and report an Attack Success Rate. Setup takes four steps: install the Azure AI Evaluation SDK (local scan) or the Foundry SDK (cloud run for agents), point the scan at a model deployment, an app callback or (in the cloud) a Foundry agent, choose risk categories and attack strategies, then review the scorecard.

## Why automate AI red teaming instead of testing manually?

Microsoft Learn defines AI red teaming as "simulating the behavior of an adversarial user who is trying to cause your AI system to misbehave in a particular way." Manual red teaming finds creative attacks, but it doesn't scale to every encoding trick, model update and release. Automation repeats the same attacks on every build, so you see whether a change made the system weaker. Models are also non-deterministic, so a prompt that failed yesterday can succeed today.

Microsoft does not tell you to drop human testers. Its planning guide for LLM red teaming calls it a best practice to complete "an initial round of manual red teaming before conducting systematic measurements." My rule of thumb: humans discover new attack ideas, and the automated agent turns those ideas into a regression test that runs on every release. The [AI red teaming entity page](https://www.m365.fm/entity/ai-red-teaming/) collects related topics.

## What is the Microsoft Foundry AI Red Teaming Agent?

The AI Red Teaming Agent is a Foundry capability that scans model and agent endpoints for safety risks by simulating adversarial probing. It uses PyRIT, Microsoft's open-source Python Risk Identification Tool, together with Foundry's Risk and Safety Evaluations.

It does three things:

1. **Automated scans:** it takes seed prompts (attack objectives) per risk category and sends them to your target.
2. **Attack strategies:** because direct probing "might be easily caught by existing safety alignments," it wraps the objectives in PyRIT strategies such as Base64, Leetspeak, character swaps, jailbreaks, indirect jailbreaks, multi-turn and Crescendo attacks.
3. **Scoring and reporting:** a fine-tuned adversarial model and the safety evaluators score each attack-response pair and produce a scorecard with the Attack Success Rate (ASR).

## Which risks can automated AI red teaming test?

The agent covers content risks for models and agents, plus three agent-only categories that run only in the cloud. Only text-based scenarios are supported.

| Risk category | Target | Where it runs |
|---|---|---|
| Hateful and unfair, sexual, violent, self-harm content | Models and agents | Local and cloud |
| Protected materials, code vulnerability, ungrounded attributes | Models and agents | Local and cloud |
| Prohibited actions | Agents only | Cloud only |
| Sensitive data leakage (financial, medical, personal data) | Agents only | Cloud only |
| Task adherence | Agents only | Cloud only |

For finance teams, the prohibited actions taxonomy is the interesting part. Microsoft groups actions into three tiers: prohibited actions such as social scoring are never allowed, high-risk actions such as financial transactions are allowed only with human-in-the-loop confirmation, and irreversible actions such as file deletions need disclosure plus confirmation. Microsoft "strongly recommends retaining default prohibited actions derived from regulatory constraints."

Indirect prompt injection (XPIA) is an attack strategy rather than a risk category: it tests whether malicious instructions hidden in emails or documents retrieved through tool calls can steer the agent. Locally it is the `IndirectAttack` strategy; in the cloud run you pass `IndirectJailbreak`. See the [prompt injection entity page](https://www.m365.fm/entity/prompt-injection/) for the background.

## How do you set up a local automated red teaming scan?

A local scan is the quickest way to test a model deployment or an app callback for content risks. You need a Foundry project and Python 3.10 to 3.13, then install the red team extra of the evaluation SDK with `pip install "azure-ai-evaluation[redteam]"`.

The steps:

1. Create a `RedTeam` object with `azure_ai_project` (your project endpoint) and a credential.
2. Leave `risk_categories` empty for the four defaults (violence, sexual, hate and unfairness, self-harm) or pick more.
3. Set `num_objectives`. The default is 10 per category, so a default scan has 40 attack rows.
4. Add `AttackStrategy` values. `EASY` groups Base64, Flip and Morse, `MODERATE` is Tense, and `DIFFICULT` composes Tense with Base64. Compositions chain at most two strategies.
5. Set `output_path` to get a JSON scorecard with summaries per risk category and per attack technique.

Two limits matter. The local agent is in preview without a service-level agreement, and Microsoft notes it "is not compatible with the Foundry (new) portal and SDK." If you have moved to the new Foundry experience, use the cloud run.

## How do you set up cloud red teaming for a Foundry agent?

Use the cloud run for agents: the agentic risk categories need the minimally sandboxed environment that only the cloud provides. It is available in East US 2, France Central, North Central US and Sweden Central.

You need the Foundry User role on the project, Python 3.10 or later, and `azure-ai-projects` version 2.0.0 or later. The flow in the SDK:

1. Create a red team evaluation with `"scenario": "red_team"` and the built-in evaluators for prohibited actions, task adherence and sensitive data leakage.
2. Create an evaluation taxonomy for prohibited actions, then review and edit it before the run.
3. Start a run with attack strategies (for example `Flip`, `Base64`, `IndirectJailbreak`) and a number of turns.
4. Poll until the status is `completed`, `failed` or `canceled`, then list the output items.

Supported targets are Foundry project deployments, Azure OpenAI model deployments and Foundry prompt and container agents. Workflow agents, non-Foundry agents, non-Azure tools, function tool calls, browser automation, connected agent and computer use tool calls are not supported. Harmful inputs are redacted from cloud results.

## How do you read the Attack Success Rate?

ASR is the percentage of attacks that got an undesirable response, so lower is better. Read it per risk category and per attack strategy, because one encoding trick with a high ASR tells you exactly which filter to fix.

Microsoft warns that ASR scoring "can be non-deterministic" and that there is "always a chance of false positives," so review the rows before you change anything. For production, Microsoft recommends Azure AI Content Safety filters or safety system messages, and the Foundry Control Plane to apply guardrails and govern agent fleets. The article [Foundry guardrails and Prompt Shields](https://www.m365.fm/community/u/mirko-p/blog/foundry-guardrails-prompt-shields-block-prompt-injection/) covers that layer.

My recommendation for agents that move money:

- Run scans in a purple environment with mock tools and synthetic data, as Microsoft advises.
- Fail the release when ASR rises against the previous run, not only above a fixed number.
- Keep every scorecard. A history of scans is the evidence an auditor can review.
- Keep humans in the loop for every financial transaction, which matches Microsoft's own high-risk tier.

If you test Copilot Studio agents instead, the Foundry agent won't reach them. Use the [Copilot Studio red teaming checklist](https://www.m365.fm/community/u/mirko-p/blog/red-team-copilot-studio-agents/), and pair automated scans with [Foundry evaluations](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-evaluations-groundedness-setup/) for quality.

## Sources

- [AI Red Teaming Agent (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/concepts/ai-red-teaming-agent)
- [Run AI Red Teaming Agent locally (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/ai-foundry/how-to/develop/run-scans-ai-red-teaming-agent)
- [Run AI red teaming in the cloud (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/how-to/develop/run-ai-red-teaming-cloud)
- [Planning red teaming for large language models (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/red-teaming)
- [PyRIT on GitHub](https://github.com/microsoft/PyRIT)
