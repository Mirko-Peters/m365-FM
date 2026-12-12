---
title: "AI Builder Confidence Threshold: Set It Up in Power Automate"
summary: "An AI Builder confidence threshold routes each extracted value by its 0 to 1 score: automate high scores and send low ones to a person in Power Automate."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [ai-builder, power-automate, ai-builder-document-processing, confidence-score]
video: 8YetKeUFz7A
video_title: "The Probability Shift   How AI is Rewriting Power Platform Design"
video_date: 2026-10-20
keypoints:
  - "AI Builder returns a confidence score from 0 to 1 for each extracted field. Values close to 1 mean the model is more confident."
  - "In the Process documents action, each field has a {field} confidence score output, and table cells have a {table}{column} confidence score output."
  - "Microsoft Learn doesn't recommend a threshold value. The feedback loop example uses 0.7 for the Total field, so you calibrate your own value with test documents."
  - "Confidence scores for tables and table cells exist only for general documents, and AI Builder provides no row-level score."
  - "The AI Builder feedback loop is a preview feature for custom document processing models only and stores documents in a Dataverse table."
  - "Microsoft's human review guidance for prompts mentions no confidence score, so prompt output needs deterministic checks and human oversight."
faq:
  - q: "Is a confidence score the same as accuracy?"
    a: "No. A confidence score is the model's estimate of how sure it is about one prediction. It isn't a guarantee that the value is correct. A wrong value can still come with a high score, which is why business-rule checks still matter after the threshold."
  - q: "Why does every cell in my table show the same confidence score?"
    a: "Microsoft Learn notes that the table's score stays the same across cells in the flow output. Row-level scores aren't provided, and table confidence is available only for general documents, not fixed-template documents."
  - q: "Do I need to convert the confidence score before comparing it?"
    a: "The confidence score is a float, so a Condition can compare it with a number such as 0.9 directly. The extracted values are returned as strings, so convert amounts with float() and remove currency symbols with replace() before you use them in math or in a threshold rule."
  - q: "How do I raise confidence scores for a custom model?"
    a: "Check that fields and tables are tagged correctly in all training documents and add more samples that contain the weak field. The feedback loop lets a flow collect low-confidence production documents so you can tag them and retrain the model."
  - q: "Does the prebuilt invoice model return confidence scores?"
    a: "Yes. The invoice processing page lists a confidence output for most fields, for example Confidence of invoice total and Confidence of vendor name, each scored from 0 (low confidence) to 1 (high confidence). The (text) variants of fields have no separate confidence output."
---

An AI Builder confidence threshold is a number between 0 and 1 that your Power Automate flow compares with the confidence score of an extracted field. Values at or above the threshold continue automatically. Values below it go to a person for review. Microsoft Learn defines the score but doesn't recommend a threshold, so you set and calibrate it yourself.

To set one up, add a Condition after the AI Builder action, check whether the field's confidence score is greater than or equal to your threshold (for example 0.9), and put the automatic path under **If yes** and the review path under **If no**. The sections below show where the score appears, which values to start with and what the score can't tell you.

## What is an AI Builder confidence score?

A confidence score is AI Builder's estimate of how sure a model is about one prediction. Microsoft Learn describes it as a float in the range 0 to 1, where values close to 1 indicate greater confidence that the extracted value is accurate.

The score is calculated from characteristics of the training data, such as how often a field has a value, and from the document being processed. It is an estimate, not a guarantee. The [confidence score](https://www.m365.fm/entity/confidence-score/) entity page has a short definition.

## Where does the confidence score appear in Power Automate?

Each AI Builder action exposes the score as dynamic content next to the value it belongs to.

| Model or action | Confidence output | Notes |
|---|---|---|
| Process documents (custom document processing) | `{field} confidence score` | Renamed from Extract information from documents in May 2025 |
| Process documents, tables | `{table}{column} confidence score` | General documents only, no row-level score |
| Prebuilt invoice processing | `Confidence of <field>`, for example Confidence of invoice total | Most fields have their own score; (text) variants have none |
| Category classification (prebuilt) | `Confidence score` | One score for the predicted category |

Two details often trip people up. First, all document processing values are returned as strings, so convert numbers with `float()` before you calculate with them. Second, the table score stays the same across cells in the flow, so it can't point you to one bad row.

## How do you set up an AI Builder confidence threshold in a flow?

Add a Condition after the AI Builder action, compare the confidence score with your threshold, and put the automatic path under **If yes** and the review path under **If no**.

1. Add the **Process documents** action and select your published model.
2. Add a **Condition**. Select the confidence score of the field that carries the business risk, for example the invoice total, choose **is greater than or equal to** and enter your threshold. In expression form, the same check is `greaterOrEquals(<confidence score>, 0.9)`.
3. Under **If yes**, write the record to Dataverse, SharePoint or your ERP connector.
4. Under **If no**, create an item in a review list or table with the file link, the extracted value and the score, and notify the reviewer.
5. Optionally add the action **Save file to AI Builder feedback loop** on the review path so the document can be used for retraining later.

Check the critical fields one by one, not an average. A total at 0.62 doesn't become safe because the vendor name scored 0.99.

## What confidence threshold should you use?

There is no official value. The only number Microsoft uses on the feedback loop page is an example: documents whose Total field scores below 0.7 (70%) go to the feedback loop.

My rule of thumb from the video is three zones:

| Zone | Score | Action |
|---|---|---|
| Green | 0.90 and higher | Process automatically |
| Yellow | 0.60 to 0.89 | Send to a person for a quick check |
| Red | below 0.60 | Reject or escalate, never write to production |

Treat these as starting values. Run a representative batch of real documents through the model, compare the scores with what a person would have entered, and move the line to where the errors start.

My recommendation: tie the threshold to the business risk, not to the model. A small expense line can pass at 0.70, while a large purchase order should need 0.98 or more. You can compute the threshold in the flow with an expression such as `if(greater(float(replace(<Total value>, '$', '')), 10000), 0.98, 0.85)` and compare the score with that result. The limit of 10,000 is only an example. The same idea works in Power Apps with Power Fx, where Microsoft's examples read values like `First(FormProcessor1.Results.'Table 1').Amount.Confidence`.

## Why isn't a high confidence score enough on its own?

A high score says the model is sure it read the document correctly. It doesn't check whether the document makes sense.

My rule: let AI read, let the flow calculate. After extraction, a deterministic step should recompute totals from the line items, check the tax and confirm the vendor exists in your master data. If the extracted total differs from the calculated one, route the item to review even when the score is 0.95.

This matters more for prompts. Microsoft Learn's human review page for prompts warns about fabrication and prompt injection and recommends rigorous testing, grounding data and human oversight. That page mentions no confidence score, so prompt output needs rule checks and an approval step. The article on [AI approvals vs Power Automate approvals](https://www.m365.fm/community/u/mirko-p/blog/ai-approvals-vs-power-automate-approvals/) helps you choose the review step, and [try-catch error handling across child flows](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/) keeps the review path from failing silently.

## How do you improve low confidence scores over time?

Retrain the model with the documents that scored low. The AI Builder feedback loop (preview) stores selected production documents in a Dataverse table named **AI Builder Feedback Loop**, from which you add them as training data, tag them and retrain.

- It works only for custom document processing models.
- Documents can be added only from Power Automate cloud flows.
- The data can't move between environments.
- The model owner and the flow owner should be the same person.

Microsoft also advises checking that tables are tagged correctly in all documents and adding more samples that contain the weak table. Track the share of items that land in the review list per vendor or document type. That number tells you where to retrain first. For the bigger picture, see the [AI Builder](https://www.m365.fm/entity/ai-builder/) entity page.

## Sources

- [Interpret confidence scores (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/interpret-confidence-score)
- [Use a document processing model in Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/form-processing-model-in-flow)
- [Use the invoice processing prebuilt model in Power Automate (Microsoft Learn)](https://learn.microsoft.com/ai-builder/flow-invoice-processing)
- [Use the category classification prebuilt model in Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/prebuilt-category-classification-pwr-automate)
- [Feedback loop (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/feedback-loop)
- [Human review for automation with a prompt (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/azure-openai-human-review)
