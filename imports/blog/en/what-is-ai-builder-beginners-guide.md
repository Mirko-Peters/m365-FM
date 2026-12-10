---
title: "What Is AI Builder? A Beginner's Guide to Models and Credits"
summary: "What is AI Builder? A no-code Power Platform feature that adds prebuilt and custom AI models to Power Apps and Power Automate. Model runs cost credits."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [ai-builder, power-automate, power-apps, ai-builder-document-processing, copilot-credits]
video: jlRCrYIBG14
video_title: "AI Builder for Beginners: Automate Tasks Without Coding"
video_date: 2026-11-23
keypoints:
  - "AI Builder is a Microsoft Power Platform feature that lets you use prebuilt or custom AI models in Power Apps and Power Automate without writing code."
  - "Prebuilt models such as invoice processing, receipt processing, text recognition and sentiment analysis work right away. Custom models learn from your own data."
  - "A custom document processing model needs only five sample documents to get started, according to Microsoft Learn."
  - "A Power Automate flow that uses any AI Builder action is a premium flow and requires Power Automate premium licensing."
  - "Building and testing models doesn't consume credits. Credits are consumed only when a model runs in an app, flow, agent or agent flow."
  - "New customers can't buy AI Builder capacity add-ons anymore. AI Builder features keep working and consume Copilot Credits instead."
faq:
  - q: "Is AI Builder being retired?"
    a: "No. Microsoft is retiring AI Builder credits, not AI Builder. The capacity add-on ended sales on November 1, 2025, and seeded credits in new or renewed licenses end on November 1, 2026. Microsoft states that AI Builder features continue to be supported in all contexts, using Copilot Credits."
  - q: "Does AI Builder need Dataverse?"
    a: "Yes. Microsoft states that all environments used for AI Builder need a Microsoft Dataverse database. Plan the environment before you build, because models, credits and allocation are all managed per environment."
  - q: "What happens when an environment runs out of AI Builder credits?"
    a: "When monthly consumption exceeds the available AI Builder credits, the system tries to use Copilot Credits. This overage is never charged. If no Copilot Credits are available, model runs in flows and apps are blocked and AI Builder actions fail with EntitlementNotAvailable or QuotaExceeded errors."
  - q: "Do unused AI Builder credits roll over to the next month?"
    a: "No. AI Builder credit usage is counted per calendar month, starting on the first day, and unused capacity doesn't carry over. Buy and allocate capacity based on real monthly usage."
  - q: "Can I use AI Builder in Copilot Studio?"
    a: "Yes. AI Builder features can run in Copilot Studio agents and agent flows. There they always consume Copilot Credits, never AI Builder credits."
---

AI Builder is a Microsoft Power Platform feature that lets you add AI models to Power Apps and Power Automate without writing code. You pick a prebuilt model, such as invoice or receipt processing, or train a custom model on your own data, then use it in an app or flow. Running models costs credits, and Microsoft is moving them from AI Builder credits to Copilot Credits.

To use [AI Builder](https://www.m365.fm/entity/ai-builder/) you need an environment with a Dataverse database, and any flow with an AI Builder action needs Power Automate premium licensing. Building and testing models doesn't consume credits. Credits are used only when a model runs.

## How does AI Builder work?

AI Builder is a set of ready-made and trainable AI models built into Power Platform. Microsoft describes the process in a few steps: choose a model type, connect business data, tailor the model, let training run automatically, and use the results in apps and flows.

Three terms help:

- **Model:** a pattern finder. It learns from examples and applies what it learned to new input, for example reading the total from an invoice it has never seen.
- **Prebuilt model:** trained by Microsoft for common scenarios. You use it immediately.
- **Custom model:** trained by you on your documents, text, images or historical records.

Microsoft states that every environment used for AI Builder needs a Dataverse database. Some models are in preview and some aren't available in every region, so a model missing from your list is usually a preview or region issue.

## Which AI Builder models are prebuilt and which are custom?

Prebuilt models cover generic tasks like reading receipts or detecting language. Custom models cover tasks specific to your business, like reading your own forms or predicting your own outcomes.

| Data type | Prebuilt models | Custom models |
|---|---|---|
| Documents | Invoice processing, receipt processing, ID reader, business card reader, contract processing, text recognition | Document processing |
| Text | Sentiment analysis, key phrase extraction, language detection, text translation, entity extraction, category classification (preview) | Entity extraction, category classification |
| Structured data | None | Prediction |
| Images | Text recognition, image description (preview) | Object detection |

My rule of thumb: start with a prebuilt model and switch to custom only when the prebuilt one misses fields you need. Custom means more specific, not better.

AI Builder also includes prompts (text generation), the generative side of the product. If you only need text summarized or classified loosely, a prompt can be faster to set up than a custom classification model.

## How does AI Builder document processing work?

Document processing is a custom model that reads and saves information from standard documents such as invoices or tax forms. You train it on your own samples, publish it, then use it in a cloud flow or a canvas app.

Microsoft states that you only need five documents to get started. During training you mark which fields and tables the model should return. After publishing, the model reads every new document the same way and hands the values to your flow or app.

Use document processing when a layout is specific to you, for example a supplier invoice with an account number buried in a table. For standard invoices, try the prebuilt invoice processing model first.

## What is AI Builder prediction used for?

Prediction learns patterns from historical data and predicts outcomes for new records. Microsoft groups the questions into three shapes:

1. **Binary:** two possible answers, such as "Is this transaction likely to be fraudulent?"
2. **Multiple outcomes:** more than two options, such as "Will a shipment arrive early, on time, late or very late?"
3. **Numerical:** a number, such as "How many items do we need to keep in inventory?"

A prediction is only as good as the history behind it. If past data is thin or biased, the model repeats that. My recommendation: check the data quality of your Dataverse table before you trust a score in a live process.

## How do you use AI Builder in Power Automate and Power Apps?

In Power Automate you add an AI Builder action to a cloud flow. In Power Apps you use AI Builder components or Power Fx formulas.

Typical Power Automate actions include **Extract information from invoices**, **Extract information from documents**, **Recognize text in an image or a PDF document**, **Analyze positive or negative sentiment in text** and **Predict whether something will happen by record ID**. Microsoft advises leaving the **Asynchronous Pattern** setting **On** for every AI Builder action so results return properly. If you're new to flows, start with [how to use Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/).

In canvas apps, AI Builder components appear on the **Insert** tab: business card reader, receipt processor, text recognizer, form processor and object detector. Power Fx support for AI models in the formula bar is still in preview.

One licensing point catches beginners: AI Builder actions are premium connectors. A flow that uses any AI Builder action, even the free business card reader, is a premium flow and needs Power Automate premium licensing.

## How much does AI Builder cost, and what changed with Copilot Credits?

Building and testing models doesn't consume credits. Running them in apps, flows, agents or agent flows consumes credits, and Microsoft is moving AI Builder from its own credits to [Copilot Credits](https://www.m365.fm/entity/copilot-credits/).

| Date | Change |
|---|---|
| November 1, 2025 | End of sales for AI Builder capacity add-ons for new customers. AI Builder features can consume Copilot Credits when no AI Builder credits are available. AI Builder trials are discontinued. |
| November 1, 2026 | End of life for capacity add-ons and seeded credits. New or renewed Power Platform and Dynamics 365 licenses no longer include seeded AI Builder credits. |

Existing contracts keep their credits through the end of the term. In apps and flows, AI Builder features use AI Builder credits first and Copilot Credits second. In Copilot Studio they always use Copilot Credits. There is no automatic conversion between the two currencies.

Rates differ a lot by model. In AI Builder credits, custom document processing costs 100 per page, receipt, invoice and ID analysis 32 per page, and text recognition 3 per page. In Copilot Credits, custom document processing and receipt, invoice and ID analysis cost 8 per page, and text recognition 0.1 per page. Prediction and the business card reader are free.

AI Builder credit usage resets on the first day of each month, and unused capacity doesn't roll over. When an environment runs out of AI Builder credits, the system tries Copilot Credits. This overage is never charged. If no Copilot Credits are available, runs in flows and apps are blocked.

My recommendation: estimate pages per month before you pick custom document processing. A model that reads a few hundred pages a month is cheap; one that reads every scanned page in the company is a budget item.

## Which task should you automate first with AI Builder?

Pick a repetitive, rules-light task with a clear input and output: receipts for expense reports, sorting customer feedback by sentiment, or reading supplier invoices into a list. Keep a human review step on anything that changes financial records until the model has proven itself on real documents. For a broader comparison of automation options, see [Copilot Studio agent flows vs Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/).

## Sources

- https://learn.microsoft.com/en-us/ai-builder/overview
- https://learn.microsoft.com/en-us/ai-builder/model-types
- https://learn.microsoft.com/en-us/ai-builder/form-processing-model-overview
- https://learn.microsoft.com/en-us/ai-builder/prediction-overview
- https://learn.microsoft.com/en-us/ai-builder/use-in-flow-overview
- https://learn.microsoft.com/en-us/ai-builder/use-in-powerapps-overview
- https://learn.microsoft.com/en-us/ai-builder/administer
- https://learn.microsoft.com/en-us/ai-builder/administer-licensing
- https://learn.microsoft.com/en-us/ai-builder/credit-management
- https://learn.microsoft.com/en-us/ai-builder/endofaibcredits
