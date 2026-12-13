---
title: "Azure Content Understanding: What It Is and When to Use It"
summary: "Azure Content Understanding turns documents, images, audio and video into fields from your schema. When to use it and when Document Intelligence fits better."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [azure-ai-content-understanding, azure-ai-document-intelligence, microsoft-foundry, intelligent-document-processing, power-automate, dataverse]
video: Rkm5fOgEGN8
video_title: "Content Understanding and Document AI   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Content Understanding in Foundry Tools uses generative AI to turn documents, images, audio and video into a user-defined output format."
  - "Version 2025-11-01 of the Content Understanding API is generally available and is the version Microsoft recommends for production."
  - "An analyzer combines content extraction settings, a field schema and model deployments. Fields are filled with the methods extract, classify or generate."
  - "Confidence scores from 0 to 1 and grounding regions are returned per field when estimateFieldSourceAndConfidence is enabled in a document analyzer."
  - "Microsoft recommends Document Intelligence prebuilt models for standard structured forms and Content Understanding analyzers for unstructured documents and custom extraction without labels."
  - "Document Intelligence containers are currently the only option for on-premises or air-gapped document extraction."
faq:
  - q: "Do I have to migrate from Document Intelligence to Content Understanding?"
    a: "No. Microsoft states that for existing Document Intelligence users, APIs, endpoints, SDKs and billing are unchanged and no migration is required. Move a workload only when it needs something Content Understanding does better, such as zero-shot custom fields or unstructured documents."
  - q: "Does Content Understanding need labeled training data?"
    a: "Not for a custom analyzer. For custom extraction without labels, Microsoft recommends a zero-shot custom analyzer: you describe each field in plain language and iterate fast. Labeled training is the Document Intelligence custom model approach, which Microsoft says can train a neural model with as few as five labeled samples."
  - q: "Can Content Understanding prepare documents for RAG and search?"
    a: "Yes. Output can be Markdown for search and retrieval or structured JSON matching your schema. The prebuilt-documentSearch analyzer is the one Microsoft recommends for RAG document ingestion, with image, audio and video variants available."
  - q: "Is a confidence score the same as accuracy?"
    a: "No. The score is a reliability estimate for one field in one document, not a guarantee that the value is correct. Combine it with business validation such as vendor lookups, duplicate checks and totals that must add up before you let a record pass without review."
---

Azure Content Understanding is a Microsoft Foundry tool that uses generative AI to turn documents, images, audio and video into structured fields you define in a schema. Use it when the fields you need sit in varied or unstructured content, or in audio and video. For standard forms like invoices or receipts, Microsoft still recommends Document Intelligence prebuilt models.

## What is Azure Content Understanding?

[Azure Content Understanding](https://www.m365.fm/entity/azure-ai-content-understanding/) in Foundry Tools is a service in the Microsoft Foundry resource that processes content into a user-defined output format. It returns either Markdown for search and retrieval or structured JSON that matches your schema.

In practice, it is the layer between a file a person can read and data a process can use. OCR alone gives you characters. A page can hold an invoice number, a purchase order number, a customer number and a phone number, and OCR can't tell you which one belongs in the invoice field. Content Understanding works from the field definitions you give it and returns a named value for each.

API version `2025-11-01` is generally available and recommended for production. The preview version `2026-06-01-preview` is meant for early-access testing and evaluation.

## How does Azure Content Understanding extract fields?

Content Understanding extracts fields through an analyzer. An analyzer bundles content extraction settings, a field schema and the model deployments it uses.

A schema is the agreed shape of the result. For an invoice workflow it might contain supplier name as text, invoice date as a date, total as a number and a table of line items. Each field uses one of three methods:

- **Extract:** take the value as it appears in the content. This works for documents only.
- **Classify:** choose from a predefined set of categories, for example invoice, credit note or statement.
- **Generate:** produce a value from the input, such as a summary or an inferred field.

Microsoft describes this as defining a schema "with no complex prompt engineering." You describe what you want, not how to find it.

## Which prebuilt analyzers does Content Understanding offer?

Content Understanding ships prebuilt analyzers for content extraction, RAG and specific domains. Any prebuilt analyzer can also serve as a template for a custom analyzer. Prebuilt definitions can change across API versions, so Microsoft advises copying a prebuilt analyzer for production instead of relying on it directly.

The content extraction analyzers `prebuilt-read`, `prebuilt-layout` and `prebuilt-digitalParse` need no language or embedding model. `prebuilt-documentSearch` is the recommended analyzer for RAG document ingestion. Domain analyzers include `prebuilt-invoice`, `prebuilt-receipt`, `prebuilt-purchaseOrder`, `prebuilt-contract`, `prebuilt-idDocument`, many US tax forms, and `prebuilt-callCenter` for audio. Custom analyzers derive from one of four base analyzers: `prebuilt-document`, `prebuilt-image`, `prebuilt-audio` or `prebuilt-video`.

If you feed documents into a search index, the chunking and retrieval choices matter as much as extraction. I cover that in [improving RAG accuracy on Azure](https://www.m365.fm/community/u/mirko-p/blog/improve-rag-accuracy-azure-chunking-retrieval/).

## Azure Content Understanding vs Document Intelligence: which should you use?

Use Document Intelligence prebuilt models for standard structured forms. Use Content Understanding for unstructured documents, multimodal content, RAG preprocessing and custom fields without labeled training data.

The table condenses Microsoft's recommendation for [Document Intelligence](https://www.m365.fm/entity/azure-ai-document-intelligence/) and Content Understanding.

| Scenario | Recommended tool | Reason given by Microsoft |
|---|---|---|
| OCR or layout extraction only | CU `prebuilt-read` or `prebuilt-layout` | Lower cost and richer layout extraction |
| Standard forms such as invoice, receipt, ID, tax, mortgage | DI prebuilt model | High accuracy on common structured templates |
| Contracts and legal agreements | CU `prebuilt-contract` | Better for unstructured content and inferred fields |
| Custom extraction without labels, unstructured documents | CU custom analyzer, zero-shot or with knowledge source | Describe fields in plain language, iterate fast |
| Custom extraction with labels, highly structured documents | DI custom model | Neural training with as few as five labeled samples |
| RAG preprocessing, image, audio or video | CU prebuilt or custom analyzers | Search ingestion and multimodal analysis |
| On-premises or air-gapped | DI containers | Only option today |

Existing Document Intelligence workloads don't have to move. Microsoft states that APIs, endpoints, SDKs and billing stay unchanged and that no migration is required.

My rule of thumb: if a document type has one stable layout and a DI prebuilt model already covers it, stay there. If the same field shows up in ten different places across suppliers, or lives inside sentences, start with a Content Understanding custom analyzer.

## What do confidence scores and grounding mean?

A confidence score is a reliability estimate from 0 to 1 for each extracted field. Grounding identifies the region in the content where each value was extracted or generated. Both are enabled in document analyzers with `estimateFieldSourceAndConfidence`.

The score is per field, not per document. A total can score high while the invoice number scores low because a stamp covers part of it.

My recommendation: set review rules by the cost of an error, not by the score alone. A bank detail or a legal date should go to a person every time. An internal request category can pass with a high score. Then add checks the model can't do: does the supplier exist in your vendor list, do line items plus tax equal the total, has this invoice number been processed before.

Grounding makes review fast: the reviewer sees the value and where it came from instead of searching the whole PDF.

## How does Content Understanding work with Power Automate and Dataverse?

Content Understanding is the reading layer. [Power Automate](https://www.m365.fm/entity/power-automate/) moves the work, [Dataverse](https://www.m365.fm/entity/dataverse/) keeps the record, and a Power Apps screen gives reviewers a place to correct exceptions.

A typical pattern: a file lands in a shared mailbox or SharePoint library, a flow sends it to an analyzer through the REST API, and the flow reads the returned fields and confidence values. Clean results create a record and go to the next approval. Missing or uncertain fields go to a named reviewer. If you are new to the record side, start with [Dataverse for beginners](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

If extraction should live inside Power Platform, AI Builder document processing is the other route. You can start training with five documents and use the model in a Power Automate cloud flow or a Power Apps canvas app.

## When should you not use Azure Content Understanding?

Skip it when you need full control over models and prompts or a proprietary AI stack. Microsoft says building directly on Foundry models may fit there, but confidence and grounding then require a custom implementation.

Also skip it for on-premises or air-gapped requirements, where Document Intelligence containers are the only option. Start with one document type, one clear decision and one named owner for exceptions. A review queue without an owner becomes a parking lot.

## Sources

- https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview
- https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/choosing-right-ai-tool
- https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/prebuilt-analyzers
- https://learn.microsoft.com/en-us/ai-builder/form-processing-model-overview
