---
title: "Power BI Copilot Wrong Answers: Causes and How to Fix Them"
summary: "Power BI Copilot gives wrong answers when the semantic model is ambiguous and prompts miss field names. Fix it with clear names, Prep data for AI and checks."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [copilot-in-power-bi, power-bi, semantic-model, power-bi-verified-answers, power-bi-service]
video: N_dkwN_s9PQ
video_title: "Power BI Copilot Tutorial: Stop Making These AI Mistakes"
video_date: 2026-10-20
keypoints:
  - "Microsoft Learn says Copilot in Power BI can misinterpret data and return generic or inaccurate results if the semantic model isn't prepared for AI."
  - "Prep data for AI (preview) has three tools: an AI data schema, verified answers and AI instructions. All three are saved on the semantic model, not the report."
  - "AI instructions are limited to 10,000 characters, and Microsoft says the model isn't guaranteed to follow them exactly."
  - "A verified answer takes up to 15 trigger phrases, and a semantic model can hold up to 250 verified answers."
  - "Copilot data questions don't support forecasting, anomaly detection or key influencers, so why and what-next questions fail by design."
  - "Prep data for AI requires Power BI Q&A to be enabled on the semantic model, even though Q&A experiences are going away in February 2027."
faq:
  - q: "Why does Copilot give a different answer to the same question?"
    a: "Microsoft Learn states that AI behavior is nondeterministic, so Copilot doesn't always produce the same response, even with the same input. Only the exact same prompt on an unchanged model within 24 hours is served from cache. For figures that must always match, set up a verified answer, which returns a human-approved visual when a prompt matches its trigger phrases."
  - q: "Does Copilot use the slicers I selected on the report page?"
    a: "No. Microsoft Learn says Copilot data questions don't apply the filters or slicers that currently affect visuals on the report page. Put the period, region or product into the question itself, for example 'order volume for March 2026 in the North region'."
  - q: "Can end users see the AI instructions I wrote?"
    a: "No. Microsoft Learn says end users can't see the AI instructions set on a model, and they can't disable them. Document your instructions somewhere your team can review them, for example in the model's Git repository."
  - q: "How long until my Prep data for AI changes show up in Copilot?"
    a: "Microsoft Learn says changes can take a few minutes. In Power BI Desktop, close and reopen the Copilot pane. After deploying changes through Git or deployment pipelines, refresh the model in the Power BI service to sync them. For DirectQuery and Direct Lake models, Learn adds that this sync happens only once a day."
  - q: "Do verified answers still work if Fabric IQ is enabled?"
    a: "No. Microsoft Learn notes that Copilot doesn't return verified answers when Fabric IQ is enabled. Check that setting before you invest time in authoring verified answers for a model."
---

Power BI Copilot gives wrong answers mostly because the semantic model is ambiguous and the prompt doesn't use the model's own field names. Copilot maps words in your question to tables, columns and measures. If several fields fit, or none fit well, it guesses. You fix this with clear names, Prep data for AI and a habit of checking every figure.

The short fix, in order:

1. Rename ambiguous columns and measures, and add synonyms for business terms.
2. Limit the fields Copilot considers with an AI data schema.
3. Add AI instructions for definitions such as the official revenue measure or the fiscal year.
4. Set up verified answers for KPIs that must always return the same figure.
5. Put the period and filters into the prompt, because Copilot data questions don't apply report filters or slicers.
6. Check **How Copilot arrived at this** (or the reasoning steps with Fabric IQ) before you use a number.

This guide covers the documented causes, the model fixes, better prompts and hard limits. For an overview of what [Copilot in Power BI](https://www.m365.fm/entity/copilot-in-power-bi/) does for DAX and report pages, read [Copilot in Power BI: What AI Can Do for DAX Queries and Report Building](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-power-bi-dax-queries-and-report-building/).

## Why does Power BI Copilot give wrong answers?

Copilot answers from the semantic model's metadata, and without preparation it can misread that metadata. Microsoft Learn says plainly that Copilot "can misinterpret the data and return generic or inaccurate results" when the data isn't prepared for AI.

The typical causes:

- **Vocabulary mismatch.** You ask for "total orders", the model has a measure called `Order Volume` and a column called `OrdCnt`. Copilot picks one, sometimes the wrong one.
- **Too many candidate fields.** Duplicate date columns, technical helper columns and similar measures give Copilot several plausible matches.
- **Missing context.** Copilot doesn't know your fiscal year, which revenue measure is official, or what "active customer" means in your company.
- **Ignored report filters.** Copilot data questions don't apply the filters or slicers on the current report page. A figure that looks wrong is often an unfiltered total.
- **Nondeterminism.** Microsoft states that AI behavior is nondeterministic. Copilot doesn't always produce the exact same response, even with the same input.
- **General knowledge fallback.** If a question isn't about the semantic model, Copilot may answer from the language model's general knowledge instead of your data.

Before you debug answers, rule out setup problems. Copilot in Power BI needs paid Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher); trial capacities, free SKUs and a Pro or PPU license alone aren't enough. The tenant setting **Users can use Copilot and other features powered by Azure OpenAI** must be on, and the capacity must be in a supported region.

My rule of thumb: when Copilot sounds confident and the number surprises you, assume the field mapping is wrong until you have checked it.

## How do you check a Copilot answer in Power BI?

Expand **How Copilot arrived at this** under the answer and check the fields, measures and filters it used. For ad hoc calculations, you can also verify the DAX query from the expanded view or launch DAX query view. With Fabric IQ enabled, Copilot instead shows reasoning steps, the generated DAX query and the data table it used.

Three checks for every number that leaves the pane:

1. Is it the right measure, not a similar one?
2. Is the time filter the one I asked for, not all time?
3. Does the figure match a visual or a known total in the report?

If Copilot can't show what it used, treat the answer as unverified.

## How do you fix the semantic model for Copilot?

Start with names and descriptions, then use **Prep data for AI**. Learn's guidance on data questions asks for unique, descriptive column and measure names, a model built to Power BI best practices, and synonyms on fields for business-specific terms. A column called `RevNet` helps nobody. `Net Revenue` helps Copilot and every human reading the report.

Prep data for AI (preview) is on the **Home** ribbon in Power BI Desktop, next to the Copilot button, and on the ribbon of the semantic model in the service. It requires Power BI Q&A to be enabled on the model; you can turn Q&A on from the Prep data for AI dialog. All changes are saved on the [semantic model](https://www.m365.fm/entity/semantic-model/), so they apply to every report that uses it. If you're new to the concept, start with [What Is a Semantic Model in Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/).

| Tool | What it does | Use it when | Key limit |
|---|---|---|---|
| AI data schema (Simplify data schema tab) | Defines the subset of fields Copilot prioritizes for data questions | The model has helper, duplicate or technical fields | Not used for report page creation, data search or DAX queries |
| AI instructions | Adds business context and analysis rules in plain text | Terms, fiscal calendars or the official measure are unclear | 10,000 characters, no guaranteed compliance |
| Verified answers | Returns a human-approved visual when a prompt matches trigger phrases | A KPI must give the same answer every time | 15 trigger phrases each, 250 per model, not with Fabric IQ |

### AI data schema

Select only clean, unambiguous fields on the **Simplify data schema** tab. Test it in Desktop: a question about a field outside the schema should get no answer, a question about a field inside it should.

### AI instructions

Write instructions such as "When a user asks about revenue without another qualifier, use [Net Sales]" or "The fiscal year starts on July 1." Microsoft recommends being explicit, grouping instructions by theme and keeping them focused, because conflicting rules can confuse the model. Instructions affect data capabilities, not general chat.

### Verified answers

Select a visual, open the **...** menu and choose **Set up a verified answer**, in Desktop and in the service. Microsoft suggests five to seven trigger phrases. A verified answer supports up to three filters users can adjust in natural language, but relative dates such as YTD aren't supported. Visuals with report measures or hidden fields don't work. See [Power BI verified answers](https://www.m365.fm/entity/power-bi-verified-answers/) for more.

Microsoft also notes that Q&A experiences are going away in February 2027 and recommends Copilot for Power BI instead. Q&A must still be enabled for Prep data for AI to work, so don't switch it off on models you prepare.

## How should you phrase questions to Power BI Copilot?

Use the field names that appear in the model or report, and state the period, filter and visual you want. "What were total orders last month?" leaves Copilot to guess the measure and the month. "What was Order Volume for March 2026?" names both.

For report pages, name the visual and fields: "Create a column chart of monthly Net Sales for 2025 with data labels." Then refine in follow-up prompts, since Copilot keeps the context of the current session. More prompt patterns are in [Copilot Prompts for Excel, PowerPoint and Power BI](https://www.m365.fm/community/u/mirko-p/blog/copilot-prompts-for-excel-powerpoint-and-power-bi/).

## Which questions can Power BI Copilot not answer?

Copilot data questions can't generate new insights such as anomaly detection, forecasting or key influencers. Microsoft's own examples of unsupported questions are "Why do our sales go down every July?" and "How many books do you think we will sell next year?" Copilot shows the numbers. The business reason behind them still comes from you.

Other documented limits: data questions support English only, and percentage formats can differ between the text answer and the data table. AI instructions aren't meant for visual changes or theming, so detailed formatting stays in the format pane.

My recommendation: treat Copilot as a drafting assistant. Start with one measure or one visual, verify it, then expand. Prepare the model before you roll Copilot out to business users, because they are the least likely to notice a wrong total.

## Sources

- [Overview of Copilot for Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction)
- [Ask Copilot data questions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-ask-data-question)
- [Prepare your data for AI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai)
- [AI data schemas (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-data-schema)
- [AI instructions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-instructions)
- [Verified answers (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai-verified-answers)
- [What is Power BI Q&A? (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro)
