---
title: "AI Builder Document Processing: Train a Custom Model"
summary: "AI Builder document processing: pick a document type, upload 5 to 20 samples per collection, tag fields, train, quick test and publish, then use it in a flow."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [ai-builder-document-processing, ai-builder, power-automate, intelligent-document-processing, dataverse]
video: zi9DQB1Lhdw
video_title: "Power Automate AI Builder   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "An AI Builder document processing model is a custom model you train on your own PDF, JPG or PNG samples to extract fields, tables and checkboxes."
  - "Microsoft Learn requires at least five and no more than 20 sample documents per collection, and recommends 15 to 20 for better results."
  - "A collection is a group of documents with the same layout. A model can have up to 200 collections."
  - "General documents models with tens of collections can take several hours to train, and up to 24 hours with many collections."
  - "The quick test has a 90-second time-out. The Predict operation in a Power Automate flow has a 60-minute time-out."
  - "Each form must be in its own file, or you use the Pages parameter of the Process documents action to process one form at a time."
  - "Document processing calls are limited to 360 per environment every 60 seconds, and a document can't exceed 20 MB."
faq:
  - q: "Can I train a document processing model on TIFF files?"
    a: "No. Microsoft Learn states that TIFF files can't be used for training. Train with PDF, JPG or PNG files. Once the model is trained, it can extract data from TIFF files when you use it in a Power Automate cloud flow."
  - q: "Why does my quick test fail with a 408 Dependency Timeout error?"
    a: "The quick test stops after 90 seconds. Test with smaller files that have fewer pages. For large files, Microsoft recommends validating them in a Power Automate flow, because the Predict operation there allows up to 60 minutes."
  - q: "Can I create a document processing model inside a solution?"
    a: "Not at the moment. The AI Builder FAQ states that it isn't possible to create a model in a solution. Plan your ALM process with that in mind."
  - q: "Does a page without data still cost credits?"
    a: "Yes. Microsoft Learn states that every page you process with document processing consumes credits, even if the page doesn't contain data to extract. Use the Pages parameter to skip cover sheets and attachments you don't need."
  - q: "Can a field that continues on the next page be extracted?"
    a: "No. Fields and table rows that split across page boundaries aren't currently supported. A table that spans several pages is supported if you tag it on every page with This table continues on next page."
---

To train an AI Builder document processing model, open **AI hub** > **AI models** > **Extract custom information from documents**, choose a document type, list the fields to extract, upload at least five samples per layout, tag them, then select **Train**. After a **Quick test** you publish the model and call it from a Power Automate flow with the **Process documents** action. The result is a custom model that extracts named fields, tables and checkboxes from your own forms.

## What do you need before you build an AI Builder document processing model?

You need a Power Platform environment with a Dataverse database and at least five sample documents per layout. Microsoft Learn states: "In AI Builder, all the environments need to be provided with a Microsoft Dataverse database."

Typical inputs for a custom [AI Builder](https://www.m365.fm/entity/ai-builder/) document processing model are supplier invoices, order sheets or application forms. If you need the basics of prebuilt versus custom models first, read [what AI Builder is](https://www.m365.fm/community/u/mirko-p/blog/what-is-ai-builder-beginners-guide/).

Your samples must meet these requirements:

- PDF, JPG or PNG. Text-based PDFs are better than scans, because scanned PDFs are handled as images.
- No more than 20 MB per document.
- Images between 50 × 50 and 10,000 × 10,000 pixels.
- No password lock on PDFs.
- TIFF works only after training, in a cloud flow.

## Which document type should you choose?

Choose **Fixed template documents** when fields sit in similar places for each layout, and **General documents** when there is no set structure or the format is complex. The wizard offers three types:

| Document type | Use it when | Training time | Notes |
|---|---|---|---|
| Fixed template documents (formerly structured) | Fields sit in similar places for a given layout, such as a tax form | Quick | Only type that supports signature extraction |
| General documents (formerly unstructured) | No set structure or a complex format | Long, up to 24 hours with many collections | Can also handle structured documents |
| Invoices | The prebuilt invoice model misses fields you need | Not stated | Adds custom fields to the prebuilt invoice model |

My rule of thumb: start with fixed template documents if you have five clean samples of one layout. Switch to general documents when fields don't sit in predictable places across your samples. You can switch between fixed template and general documents later, but not for invoices.

## How do you train an AI Builder document processing model step by step?

You run a wizard in Power Apps or Power Automate, tag your samples and select **Train**. The steps from Microsoft Learn:

1. Sign in to Power Apps or Power Automate and select **... More** > **AI hub**.
2. Under **Discover an AI capability**, select **AI models** > **Extract custom information from documents** > **Create custom model**.
3. Choose the document type.
4. Define the information to extract: add each text field, number field, date field, checkbox or table. For numbers you set the decimal separator (dot or comma), for dates the format.
5. Create one collection per layout and upload at least five samples to each.
6. Tag every document: draw a rectangle around a value and pick the field name. If a field is missing from a document, select **Not available in document**.
7. Select **Train**, then **Quick test**, then **Publish**.

A table that runs over several pages needs **This table continues on next page** during tagging. A field that wraps to the next line uses **Continue tagging**.

### How many sample documents do you need?

You need at least five and no more than 20 documents per collection. The AI Builder FAQ says "To improve results, use 15 to 20 sample documents," and asks you not to exceed 20.

My recommendation: tag five first, train, test, then add samples where a field scores low. Microsoft advises checking that the field is tagged correctly in all documents and providing more samples in which the field is present.

### How should you name fields?

Name each field after the value it holds. For general documents, Microsoft Learn says: "Label fields relevant to their values for better extraction accuracy," for example `supplier_id` for a supplier ID, and field names should match the document's language. A German invoice gets German field names.

## How long does AI Builder document processing training take?

Fixed template models train quickly. General documents models are slower: Microsoft states that models with tens of collections "can take several hours and, in rare occasions, time out," and that you should expect to wait up to 24 hours with many collections.

The quick test has its own limit. If a file takes more than 90 seconds, you get **408 - Dependency Timeout**. Test with smaller files, and validate large ones in a flow, where the Predict operation allows 60 minutes.

## How do you use the trained model in Power Automate?

Add the **Process documents** action to a cloud flow, pick your model and pass the file content into the **Form** field. Before May 2025, the action was called **Extract information from documents**.

Each extracted field returns a value and a confidence score between 0 and 1. Route low scores to a person with an [AI Builder confidence threshold](https://www.m365.fm/community/u/mirko-p/blog/ai-builder-confidence-threshold-power-automate/) instead of writing them straight into your system.

Two settings decide whether the flow works:

- **Asynchronous Pattern:** Microsoft says to leave it **On** for any AI Builder action so results return properly.
- **Pages:** under **Advanced parameters**, enter a page or range such as `1` or `3-5`. The range must contain exactly one form.

## What are the limits of AI Builder document processing?

The limits are about volume, file shape and recognition quality. Check them before you promise a go-live date.

| Limit | Value |
|---|---|
| Calls per environment | 360 every 60 seconds, across document processing models including prebuilt receipt and invoice models |
| Document size | 20 MB |
| Collections per model | 200 |
| Tagged fields (cloud flow) | 300 |
| Fields or rows split across pages | Not supported |
| Forms per file | One. Split PDFs with several invoices, or use Pages |
| Create in a solution | Not possible |

Recognition has hard limits. Microsoft lists confusions such as 0 and O, 1 and l, 4 and A, and a 5 over a line read as $. For these, "nothing can be done in AI Builder to improve the recognition." The fix is a better source document with higher scan quality and a cleaner layout.

Every processed page consumes credits, even if it contains no data. Rates and the move to Copilot Credits are covered in the [AI Builder beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-ai-builder-beginners-guide/). If your volume or layouts outgrow these limits, compare [Azure Content Understanding](https://www.m365.fm/community/u/mirko-p/blog/azure-content-understanding-what-it-is-when-to-use/).

My recommendation: run one month of real document counts against the 360-calls limit and your credit budget before you build. That number decides more than the model does.

## Sources

- https://learn.microsoft.com/en-us/ai-builder/create-form-processing-model
- https://learn.microsoft.com/en-us/ai-builder/form-processing-model-requirements
- https://learn.microsoft.com/en-us/ai-builder/tag-form-processing-model
- https://learn.microsoft.com/en-us/ai-builder/form-processing-train
- https://learn.microsoft.com/en-us/ai-builder/form-processing-faq
- https://learn.microsoft.com/en-us/ai-builder/improve-form-processing-performance
- https://learn.microsoft.com/en-us/ai-builder/form-processing-model-in-flow
- https://learn.microsoft.com/en-us/ai-builder/use-in-flow-overview
- https://learn.microsoft.com/en-us/ai-builder/administer
- https://learn.microsoft.com/en-us/ai-builder/prebuilt-invoice-processing
