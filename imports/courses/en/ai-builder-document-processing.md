# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Builder Document Processing: 2026 Practitioner Guide (55 characters) |
| Meta description | AI Builder document processing in Power Automate: model choice, the Process documents action, confidence checks, Copilot Credit costs and AI form fill. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/ai-builder-document-processing/` |
| Main keyword | AI Builder document processing |
| Search intent | Practical: "How do I extract data from invoices and forms with AI Builder in Power Automate, which model do I pick, what does it cost now that AI Builder credits are ending, and how does AI form fill help users enter data in apps?" Audience: Power Platform makers, solution architects, CoE and license owners |
| Secondary keywords | AI Builder Process documents action, custom document processing model, AI Builder invoice processing, AI Builder confidence score, AI Builder credits end of life, AI Builder Copilot Credits, AI Builder capability rate table, AI form fill assistance, smart paste Power Apps, model-driven app form fill |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,591 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "AI Builder document processing Power Automate guide 2026" and "AI Builder document processing custom model requirements". Page one is almost entirely Microsoft Learn: the document processing overview, "Create a document processing model", "Use a document processing model in Power Automate", the invoice processing reference, a Learn training module on AI Builder document automation and older Power Platform blog posts from 2021 and later.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Use a document processing model in Power Automate" (updated January 14, 2026) | 1,500 | exact action name, outputs, page range tip, string conversion | no validation design, no cost, no human review pattern |
| learn.microsoft.com "Create a document processing model" (updated January 14, 2026) | 1,200 | collections, five samples per collection, fixed template vs general documents | no guidance on when prebuilt is enough, no cost |
| learn.microsoft.com "End of AI Builder credits" (updated October 2, 2026) | 900 | dates and the fallback rule | not linked from the how-to pages; no worked cost example |
| Microsoft Power Platform blog posts on document automation (2021 and later) | 800 each | scenario ideas | pricing and action names are outdated |

**Gaps this article fills:** No ranking page joins the build steps, the November 2026 credit change and a cost estimate in one place, and none explains where AI Builder ends and the AI form fill features in model-driven apps begin. This article gives a model decision table, a validation pattern with confidence thresholds, a cost calculation from the official rate table and an admin checklist, all as of December 2026. Copilot Studio agents, agent flows and their billing are left to units 13 to 17 of this course.

---

# AI Builder Document Processing: Extract, Validate and Pay for It in 2026

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** AI Builder document processing reads PDFs and images and returns fields, tables and a confidence score for each value. Use a prebuilt model (invoice, receipt, ID, contract) when it covers your document, and train a custom model with at least five samples per layout when it does not [2][8]. In Power Automate, custom models run through the **Process documents** action, and the prebuilt invoice model through **Extract information from invoices** [9][12]. Since November 1, 2026, new AI Builder credits are no longer issued, and usage falls back to Copilot Credits at 8 credits per page for document processing [3][4].

> **Key takeaways**
> - AI Builder offers prebuilt models for common documents and custom models for your own layouts. Training is automatic [1][2].
> - A custom document processing model needs at least five sample documents per collection and supports up to 200 collections [8].
> - The action for custom models is called **Process documents** since May 2025; prebuilt invoices use **Extract information from invoices**. Every extracted field comes with a confidence score between 0 and 1 [9][12].
> - AI Builder capacity add-ons reached end of life on November 1, 2026. Existing credits run until contract end, then Copilot Credits pay [3].
> - Custom and prebuilt document processing cost 8 Copilot Credits per page. At pay-as-you-go rates that is $0.08 per page [4][6].
> - AI form fill assistance in model-driven apps is a separate set of Copilot features. It needs a Power Apps premium or Dynamics 365 license [11].

> **About this unit:** This is unit 11 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers AI Builder models in flows and AI-assisted data entry in apps. The previous unit covers [Adaptive Cards and Copilot in flows](https://www.m365.fm/learn/course/power-platform-advanced/adaptive-cards-power-automate/). The next unit covers [connecting business data through Fabric and the on-premises data gateway](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-on-premises-data-gateway/).

## What this unit covers and what the videos say

This unit is about putting AI into apps and flows without writing a model yourself. It has two parts: [AI Builder](https://www.m365.fm/entity/ai-builder/) models that you call from Power Automate or Power Apps, and the AI form fill features that help users enter data in model-driven apps.

The first video, "AI Builder for Beginners: Automate Tasks Without Coding", explains models as pattern finders, the four steps (pick a model type, connect data, train, use), prebuilt versus custom models and the cost question. The concepts hold; the pricing chapter is outdated. It budgets with an AI Builder add-on of about one million credits for around $500 per month. That add-on cannot be bought by new customers since November 1, 2025, and it reached end of life on November 1, 2026 [3]. Use the cost section below instead.

The second video, "Stop Manual Data Entry! PowerApps AI Data Entry Agent", shows a model-driven form filled from pasted text and uploaded files. The demo is accurate in spirit. The name is not. Microsoft Learn calls the feature AI form fill assistance, with smart paste and a Files option on the form fill assist toolbar [11]. Search for those names when you look for documentation.

What this article does not repeat: generating whole apps with AI is [unit 4](https://www.m365.fm/learn/course/power-platform-advanced/power-apps-plan-designer-power-pages/). Copilot Studio agents, agent flows and their billing start in unit 13 and are compared in [unit 17 on agent flows versus Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/).

## AI Builder in one page

AI Builder is "a Microsoft Power Platform feature" that lets you "create and use AI models that optimize your business processes" [1]. It lives in Power Apps and Power Automate under **AI hub** > **AI models**. You either use a prebuilt model "that is ready for many common business scenarios" or create a custom model for your needs [1].

Microsoft's rule of thumb: "use *custom* AI Builder models for applications where you're working with data that's unique to your business. Use *prebuilt* models for scenarios that are common across different types of businesses" [2].

The model catalog as of December 2026 [2]:

| Data type | Model | Build type |
|---|---|---|
| Documents | Invoice processing, receipt processing, ID reader, business card reader, contract processing | Prebuilt |
| Documents | Document processing | Custom |
| Documents and images | Text recognition | Prebuilt |
| Text | Sentiment analysis, key phrase extraction, language detection, text translation | Prebuilt |
| Text | Entity extraction | Prebuilt and custom |
| Text | Category classification | Prebuilt (preview) and custom |
| Text | Text generation (prompts) | Prebuilt (preview) |
| Structured data | Prediction | Custom |
| Images | Object detection | Custom |
| Images | Image description | Prebuilt (preview) |

Two cautions from the overview page. Some features are still in preview, and "preview features aren't meant for production use and might have restricted functionality" [1]. Availability also differs by region "because of technical dependencies" [1]. Check the region list before you promise a feature to a team in another geography.

## Prebuilt or custom: choose the model first

The first video's advice is sound: start from the task, not from the model. Ask three questions in order.

1. **Is the document a common business type?** Invoices, receipts, ID documents and contracts have prebuilt models. Try them first. No training, no samples.
2. **Does the prebuilt model return the fields you need?** The invoice model returns more than 30 fields, among them `InvoiceId`, `InvoiceDate`, `DueDate`, `VendorName`, `VendorTaxId`, `InvoiceTotal`, `AmountDue` and `PaymentTerm`, plus lists for payment details, tax details and line items [10]. If your field is not on the list, you need a custom model.
3. **Is the layout stable?** Custom document processing offers two options. "Fixed template documents" (formerly structured) suit layouts where fields sit in similar places; they train quickly. "General documents" (formerly unstructured) suit documents "when there's no set structure, or when the format is complex"; they are more powerful but have a "long training time" [8].

| Your situation | Pick | Why |
|---|---|---|
| Supplier invoices in many layouts, standard fields | Prebuilt invoice processing | Handles varied layouts, no training [10] |
| Expense receipts from employees | Prebuilt receipt processing | Common type [2] |
| Your own order form, same layout every time | Custom, fixed template | Quick training [8] |
| Delivery notes from 15 carriers, each with its own layout | Custom, one collection per layout | Up to 200 collections per model [8] |
| Free-form letters with a reference number somewhere | Custom, general documents | Built for complex or unstructured formats [8] |
| Invoice plus a field the prebuilt model lacks | Custom model, or prebuilt plus a prompt for the missing field | The prebuilt field list is fixed [10] |

**Input rules for the prebuilt invoice model** (as of December 2026) [10]:

- JPEG, PNG or PDF, up to 20 MB.
- Images between 50 x 50 and 10,000 x 10,000 pixels.
- PDFs up to 17 x 17 inches; only the first 2,000 pages are processed.
- A list of supported languages that includes English, German, French, Spanish, Italian, Dutch, Polish and the Nordic languages.

There is also a throughput limit you must design around. Document processing models, including the prebuilt receipt and invoice models, share a limit of 360 calls per 60 seconds per environment [10]. A nightly batch of 5,000 scans in one environment will hit it. Spread the work over time or use concurrency control on the loop.

## Train a custom document processing model

The build path is the same in Power Apps and Power Automate [8]:

1. Sign in and go to **AI hub** > **AI models**.
2. Select **Extract custom information from documents**, then **Create custom model**.
3. Choose the document type (fixed template or general documents).
4. Define the fields and tables you want to extract.
5. Group your samples into collections. "A *collection* is a group of documents that share the same layout" [8]. Each collection needs "at least five sample documents" [8].
6. Tag the fields on each sample.
7. Select **Train**, then **Quick test** with a document the model has not seen.
8. Publish the model so flows and apps can call it.

Accepted training files are JPG, PNG and PDF [8]. The overview page sums it up: "You only need five documents to get started" [7]. Five is the floor, not the target. Use real documents from production, including the ugly ones: skewed scans, phone photos, stamps over text.

**Practitioner tips for better models**

- **One collection per layout, not per supplier.** Two suppliers using the same accounting software often share a layout. Merge them.
- **Name fields the way your target table names columns.** `InvoiceNumber` in the model and `Invoice Number` in Dataverse make mapping obvious and reviews faster.
- **Keep a holdout set** of documents you never train on, and rerun it after every retrain.
- **Training is free.** Training a custom model needs no AI Builder or Copilot Credits, and testing a model on the AI models page is also free [5]. Iterate in the designer.

**ALM note.** Treat a custom model like any other component: build it in a development environment inside a solution and promote it with your pipeline. The ALM mechanics are covered in [unit 19 on ALM pipelines](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).

## Use the model in Power Automate

The action name changed. "Since May 2025, the **Extract information from documents** action name is **Process documents**" [9]. Older tutorials and the first video show the old name. The steps below are for a custom model. The prebuilt invoice model has its own action, **Extract information from invoices**, with an **Invoice file** input and the same optional **Pages** parameter [12].

**Minimal flow** [9]:

1. Create a flow with a file trigger, for example **When a file is created** in a SharePoint library, or a manual trigger with a **File** input for testing.
2. Add **Process documents**.
3. Pick the AI model and the document type (PDF, JPEG or PNG).
4. Put the file content from the trigger into the **Form** field.
5. Use the outputs in later actions.

**Outputs you get for each field** [9]:

| Output | Type | Meaning |
|---|---|---|
| `{field} value` | string | The extracted value |
| `{field} confidence score` | float, 0 to 1 | "How confident the model is in its prediction" |
| `{table}{column} value` | string | A table cell value |
| `{table}{column} confidence score` | float | Confidence for that cell |

Three details trip people up:

- **Everything is a string.** Convert numbers with `float()` and strip currency symbols or spaces with `replace()` before you write to a currency or decimal column [9].
- **Use the Pages parameter for long files.** "If you have a large document with only one form, we strongly recommend you use the **Pages** parameter" [9]. The page range must contain one unique form. A range that spans two forms "returns only partial data of first and second form" [9].
- **Pages cost money.** Billing for document processing is per page (see below). Processing a 40-page PDF to read a one-page form on page 1 costs 40 times what it should if you leave Pages empty.

## Validate before you write: confidence and human review

Microsoft documents the score, not a threshold. "Values close to 1 indicate greater confidence that the extracted value is accurate" [9], and the page leaves the threshold to you. That decision is the most important design choice in the flow.

**A three-lane pattern that works** (our recommendation, tune it with your holdout set):

| Lane | Rule | What happens |
|---|---|---|
| Straight through | All required fields present, every confidence at or above 0.85, business checks pass | Write the record, archive the file |
| Review | Any required field below 0.85 or a business check fails | Create a review record and notify a person |
| Reject | File is not the expected type, unreadable or a duplicate | Move to an exception folder and tell the sender |

**Business checks beat confidence.** A value can be read with 0.99 confidence and still be wrong for your process. Add checks that do not depend on AI:

- `SubTotal` plus `TotalTax` equals `InvoiceTotal` within a small tolerance.
- `InvoiceId` plus `VendorTaxId` does not already exist (duplicate check).
- `DueDate` is after `InvoiceDate`.
- The vendor exists in your master data.

**Where the human works.** A review queue in a model-driven app works well: one row per document, the file as an attachment, the extracted values in editable columns, and a status column. The reviewer corrects and approves. Approval patterns with Teams cards are in [unit 10](https://www.m365.fm/learn/course/power-platform-advanced/adaptive-cards-power-automate/), and error handling that never fails silently is in [unit 9](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/).

**Feed corrections back.** Keep the reviewer's corrections. When one collection produces many corrections, add those documents as training samples and retrain.

## What it costs after the AI Builder credit change

### The timeline

As of December 2026 [3]:

| Date | What changed |
|---|---|
| November 1, 2025 | End of sale for AI Builder capacity add-ons for new customers |
| November 1, 2026 | End of life for AI Builder capacity add-ons and seeded credits; customers must turn off auto-renew themselves |
| After November 1, 2026 | Existing add-on credits keep working until the license expires; seeded credits are honored to the end of the contract term |

Microsoft is clear that the features stay: the change "doesn't impact AI Builder features; they continue to be supported in all contexts, using Copilot Credits" [3]. There is "no automatic conversion of AI Builder credits to Copilot Studio Credits" [3].

### The fallback rule

"When using AI Builder features in Power Apps or Power Automate context, these AI Builder credits will be consumed first. If AI Builder credits are exhausted or unavailable, the system will attempt to use Copilot Studio Credits. If no Copilot Credits are available, usage will be blocked" [3].

If both currencies are assigned, consumption switches back to AI Builder credits at the start of each month. Usage is computed ideally daily, "but it can be delayed up to five (5) or more days" [3], so do not size capacity on yesterday's number.

An environment with only AI Builder credits can run AI Builder features in Power Apps and Power Automate. An environment with Copilot Credits can run them "in all contexts" [4]. Copilot Credits are allocated to an environment in the Power Platform admin center or left unallocated at tenant level [4].

### The rate table

The official AI Builder capability rate table maps each capability to a Copilot Credit rate. Selected rows as of December 2026 [4]:

| Capability | Unit | Copilot Credits | Pay-as-you-go cost |
|---|---|---|---|
| Custom document processing | 1 page | 8 | $0.08 |
| Receipt, invoice, identity document analysis | 1 page | 8 | $0.08 |
| Contract processing, image description | 1 image | 8 (free while in preview) | $0.08 |
| Object detection | 1 image | 8 | $0.08 |
| Text recognition (OCR) | 1 page | 0.1 | $0.001 |
| Sentiment, language detection, key phrases | 1,000 characters | 0.1 | $0.001 |
| Category classification, entity extraction | 1,000 characters | 1.5 | $0.015 |
| Prompt, basic model | 1,000 tokens | 0.1 | $0.001 |
| Prompt, standard model | 1,000 tokens | 1.5 | $0.015 |
| Business card reader, prediction | n/a | free | n/a |

The dollar column assumes pay-as-you-go at $0.01 per Copilot Credit [4]. The Copilot Studio rate page lists the same feature tiers, with "content processing tools per page" at 8 Copilot Credits [6].

Note the gap between OCR and document processing: 0.1 versus 8 credits per page, an 80x difference [4]. If you only need raw text, for example to search scanned letters, use text recognition, not a document model.

### A cost estimate you can repeat

Example: an accounts payable team processes 3,000 invoices per month, on average 1.5 pages each.

- Pages per month: 3,000 x 1.5 = 4,500.
- Copilot Credits: 4,500 x 8 = 36,000.
- Pay-as-you-go cost: 36,000 x $0.01 = $360 per month [4].

If the extra half page on average is a cover sheet or terms and conditions, set Pages to the invoice page only: 3,000 pages, 24,000 credits, $240. The parameter saved a third.

Add the flow licensing on top. Power Automate cloud flows "use Power Automate licensing, not Copilot Credits" [6]. If the same process runs as an agent flow in Copilot Studio, the flow actions are billed in Copilot Credits too, and prompts and models in agent flows "consume Copilot Credits" even when triggered from the test panel [5]. That trade-off is the subject of [unit 17](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/). Our [Copilot Studio pricing guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-pricing-guide-credits/) has more scenarios.

### Admin checklist for the credit change

- [ ] Find out whether your tenant has AI Builder add-ons, seeded credits or neither.
- [ ] Note each contract end date. That is the day AI Builder starts to draw [Copilot Credits](https://www.m365.fm/entity/copilot-credits/).
- [ ] Turn off auto-renew for AI Builder add-ons if you plan to move fully to Copilot Credits [3].
- [ ] Allocate Copilot Credits (prepaid or pay-as-you-go) to the environments that run AI Builder models [4].
- [ ] Open the **AI Builder Activity** page in the Power Automate portal and review consumption per model in both currencies [5].
- [ ] List flows that process documents at volume and check that each sets the Pages parameter where it can.

## AI form fill assistance in model-driven apps

The second video's "data entry agent" is a set of Copilot features in model-driven apps. It is not AI Builder and you do not train anything. The AI reads the form, your columns and the input, and proposes values [11].

| Capability | What it does | Status as of December 2026 |
|---|---|---|
| Form fill suggestions | Suggests values based on app usage and existing data | GA in Dynamics 365 apps, "production ready preview" in Power Apps [11] |
| Smart paste | Fills fields from text you copied | Preview, admin must enable [11] |
| Files (form fill assist toolbar) | Fills fields from an uploaded .txt, .docx, .csv, .pdf, .png, .jpg, .jpeg or .bmp file | No separate status on the page [11] |
| Form fill in Microsoft Copilot | Fills a main form from Copilot Chat through an apps agent | Preview [11] |

### Setup

1. The app uses the modern, refreshed look. Form fill is available "for all apps on the web where the modern, refreshed look is turned on" [11].
2. An admin enables at least one AI form fill setting. The new place is **Copilot** > **Settings** > **Power Apps** > **Data entry** in the Power Platform admin center, which is still rolling out [11]. The older switches under **Environment** > **Settings** > **Product** > **Features** are moving. Smart paste and the toolbar are also app-level settings (`FormPredictSmartPasteEnabled`, `FormFileUploadEnabled`) that you can set in the app designer [11].
3. Each column that should receive suggestions has **Allow form fill assistance** enabled [11].
4. Users hold a Power Apps premium license (Power Apps app) or a Dynamics 365 enterprise or premium license (Dynamics 365 app). "If the user doesn't have the license, the feature is hidden" [11].

### Limits that shape the design

- Main forms and quick create forms only. Copilot Chat form fill uses main forms only [11].
- Field types: text, numeric, choice and date. Lookups are supported only in Copilot Chat [11].
- "Fields that have column security aren't currently supported" [11]. Your most sensitive fields will not be filled, which is often what you want.
- "Files classified with sensitivity labels aren't supported" [11].
- Suggestions cover only the open tab, and they are "not saved in the app until you accept them" [11].
- The feature "might be unavailable intermittently" due to demand and is subject to throttling [11]. Do not build a process that only works when it is available.

### Make your schema AI-friendly

The second video makes a point worth repeating: the AI follows your schema. A column called "Territory ID V3" with no description gets poor suggestions. Before you switch form fill on:

- Give columns clear display names and descriptions.
- Replace free-text fields that hold fixed values with choice columns.
- Put the fields a user fills from an email on one tab, because suggestions cover only the open tab.
- Decide which columns should never get suggestions and leave the column property off.

Data modeling for this is in [unit 5 on Dataverse data modeling](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/).

### AI Builder or form fill?

| Question | AI Builder document processing | AI form fill assistance |
|---|---|---|
| Who triggers it? | A flow, usually unattended | A user on a form |
| Training | Prebuilt or custom model | None |
| Output | Fields with confidence scores | Suggested values to accept or reject |
| Volume | Thousands of documents | One record at a time |
| Cost model | Per page or per unit in credits | Included with the user's premium license [11] |
| Best for | Back-office intake | Front-office data entry from emails and files |

## Worked example: supplier invoices into Dataverse

A manufacturer with 400 employees receives about 2,500 supplier invoices per month into a shared mailbox. Most suppliers use common invoice layouts. Twelve suppliers send a scanned form that the prebuilt model reads poorly.

**Design (illustrative):**

1. A flow saves each attachment from the mailbox to a SharePoint library and writes a row into an "Invoice intake" Dataverse table with status "New".
2. A second flow triggers on new rows. It calls **Extract information from invoices** (prebuilt model) with `Pages` = `1-2` [12].
3. If the vendor is one of the twelve problem suppliers (lookup on the vendor table), the flow calls **Process documents** with a custom model instead. It has one collection per layout, six collections in total, eight samples each.
4. The flow converts values with `float()` and `replace()`, runs the four business checks and writes the result.
5. Records with all confidences at 0.85 or above and passing checks go to status "Ready to post". The rest go to "Review".
6. Clerks work the review view in a model-driven app. They use smart paste to copy missing details from the supplier's email.
7. A weekly flow exports corrections per vendor. Vendors with frequent corrections get their documents added to training.

**Cost estimate:** 2,500 invoices x 1.6 pages average = 4,000 pages x 8 credits = 32,000 Copilot Credits, about $320 per month at pay-as-you-go rates [4]. The clerks need a Power Apps premium license for form fill [11]. The flows run under Power Automate licensing [6].

## Common mistakes

| Mistake | Better |
|---|---|
| Budgeting with the old AI Builder add-on price from older videos | Use the capability rate table and Copilot Credits [4] |
| Processing every page of a long PDF | Set the Pages parameter [9] |
| Trusting confidence alone | Add arithmetic, duplicate and master data checks |
| Using document processing when you only need text | Use text recognition at 0.1 credits per page [4] |
| No plan for the day add-on credits expire | Allocate Copilot Credits before the contract end date [3][4] |
| Building on a preview feature for a critical process | Check status first; previews are not meant for production [1] |

## Limits and licensing (as of December 2026)

- **Credits:** add-ons and seeded credits ended on November 1, 2026; existing credits run to contract end, then Copilot Credits pay, and without either usage is blocked [3].
- **Throughput:** 360 calls per 60 seconds per environment across document processing models [10].
- **Inputs:** prebuilt invoice takes JPEG, PNG or PDF up to 20 MB; custom models need five samples per collection, up to 200 collections [8][10].
- **Form fill:** Power Apps premium or Dynamics 365 enterprise or premium license, no column-secured fields, no sensitivity-labeled files [11].

## FAQ

### What is AI Builder document processing?

It is a set of AI Builder models that read PDFs and images and return fields and tables with a confidence score per value. Prebuilt models cover invoices, receipts, IDs and contracts. A custom model learns your own layouts from at least five samples per collection [2][8].

### What happened to the "Extract information from documents" action?

It was renamed. Since May 2025 the action is called **Process documents** in Power Automate. It works the same way [9].

### Are AI Builder credits going away?

Yes. AI Builder capacity add-ons and seeded credits reached end of life on November 1, 2026. Existing credits run until the contract ends. After that, AI Builder features use Copilot Credits. The features themselves continue [3].

### How much does AI Builder invoice processing cost per page?

As of December 2026, receipt, invoice and ID analysis cost 8 Copilot Credits per page, which is $0.08 at the pay-as-you-go rate of $0.01 per credit [4].

### How many documents do I need to train a custom document processing model?

At least five per collection, where a collection is a group of documents with the same layout. A model can have up to 200 collections [8].

### What confidence score should I use as a threshold?

Microsoft does not set one. Values close to 1 mean higher confidence [9]. Start around 0.85 for required fields, test with a holdout set and add business checks that do not depend on the score.

### Is the Power Apps AI data entry agent the same as AI Builder?

No. The feature in the video is AI form fill assistance in model-driven apps, with smart paste and file upload. It needs no training and is tied to a Power Apps premium or Dynamics 365 license [11].

## Conclusion and next steps

AI Builder document processing is mature and still supported. What changed is how you pay for it. Pick the cheapest model that returns the fields you need, read only the pages you need, and never write a value that has not passed both a confidence check and a business check. For front-office data entry, AI form fill assistance gives users suggestions without a model or a flow.

Next steps:

1. List your document flows and the model each one uses. Replace document models with OCR where you only need text.
2. Add the Pages parameter and the three-lane validation pattern to your busiest flow.
3. Check AI Builder credit contract dates and allocate Copilot Credits to the right environments before they run out.
4. Pick one model-driven app, clean up its column names, and pilot smart paste with five users.

Then continue with [unit 12 on connecting business data](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-on-premises-data-gateway/), which covers Dataverse in Microsoft Fabric and on-premises SQL Server through the data gateway. For a hands-on start, see our post on [building your first AI Builder app](https://www.m365.fm/community/u/mirko-p/blog/from-zero-to-mvp-building-your-first-ai-builder-app-in-minutes/). The full course is on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the pages.

1. Overview of AI Builder (last updated January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/overview (S)
2. AI model types (last updated January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/model-types (S)
3. End of AI Builder credits (last updated October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/endofaibcredits (S)
4. Administer AI Builder licensing, AI Builder capability rate table (last updated September 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/administer-licensing (S)
5. Licensing and Copilot Credits (AI Builder; last updated June 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/message-management (S)
6. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
7. Document processing overview (last updated January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/form-processing-model-overview (S)
8. Create a document processing model (last updated January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/create-form-processing-model (S)
9. Use a document processing model in Power Automate (last updated January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/form-processing-model-in-flow (S)
10. Invoice processing prebuilt AI model (last updated January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/prebuilt-invoice-processing (S)
11. Use AI form fill assistance in model-driven apps (last updated April 21, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/user/form-filling-assistance (S)
12. Use the invoice processing prebuilt model in Power Automate (last updated January 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/ai-builder/flow-invoice-processing (S)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 11 "AI Builder and AI data entry". Videos: jlRCrYIBG14 "AI Builder for Beginners: Automate Tasks Without Coding" (concepts valid; pricing chapter with the $500 per month add-on is outdated because add-ons ended [3]); QEUQi9gC8qQ "Stop Manual Data Entry! PowerApps AI Data Entry Agent" (Learn name is AI form fill assistance, smart paste and Files [11]). German transcripts of both videos and the English summary of QEUQi9gC8qQ in `data/video_seo/en.json.gz` were used (no summary present for jlRCrYIBG14).
- Boundaries: AI-generated apps are unit 4; Copilot Studio, agent flows and their billing are units 13 to 17; ALM is unit 19. Only the minimum on agent flow billing is mentioned, with a link to unit 17.
- Deviations from `copilot-studio-guide.md` (Unit 11): adds the capability rate table [4], the fallback timing and reporting delay [3], the Process documents rename and outputs [9], invoice input limits and the 360 calls per minute limit [10], collections and fixed template vs general documents [8], free training and testing [5]. The Power Automate license page from the guide was not reopened, so the "5,000 AI Builder credits" statement is not repeated as a number.
- Our recommendations, not Microsoft statements: the 0.85 threshold and three-lane pattern, business checks, one collection per layout, holdout set, both worked examples (illustrative companies and numbers).
- Volatile, recheck: rate table [4]; form fill status and admin path (rolling out) [11]; preview status of contract processing and image description (free while in preview) [4].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 11 section of `copilot-studio-guide.md`, course data, German transcripts and 11 Microsoft Learn sources opened today.
- Internal links: course page (3x), units 10 and 12 (previous, next), units 4, 5, 9, 17, 19; entities `ai-builder`, `copilot-credits`, `mirko-peters` (present in data/entities.json); blog posts `copilot-studio-pricing-guide-credits` and `from-zero-to-mvp-building-your-first-ai-builder-app-in-minutes` (keys present in data/sidebar_related.json). Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,563.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Rechecked today: [3] end of AI Builder credits (end of sale Nov 1, 2025; end of life of add-ons and seeded credits Nov 1, 2026; fallback quote; no automatic conversion; monthly reset; up to five or more days delay; auto-renew), [4] rate table (8 credits per page for document processing and receipt/invoice/ID, 0.1 OCR, 1.5 advanced text, prompts 0.1/1.5, free business card and prediction; $0.01 per Copilot Credit pay-as-you-go), [5] free training and testing, agent flow test panel consumption, AI Builder Activity page, [6] content processing 8 credits per page and cloud flows on Power Automate licensing, [9] Process documents rename May 2025, Pages and string conversion, [10] invoice inputs and 360 calls per 60 seconds, [11] form fill status, admin paths, app settings, licensing and limits. All confirmed; no text changes needed.
- Writer open issue "8 Copilot Credits = $0.08 per page": confirmed [4]. Consistent with unit 10 (credits) and unit 12 (Copilot Credit rates).

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 covers what it is, which model, which action and what it costs; kept.
- SEO: meta title 55, description 151 characters; keyword in H1, intro and the custom model H2; FAQ 7 questions; course page linked 2x; previous (unit 10) and next (unit 12) links match the slug list.
- Expert correction: the prebuilt invoice model is not called with **Process documents** (custom models) but with its own action **Extract information from invoices**, which also has a Pages parameter (new source [12], opened today). Short answer, key takeaway, the Power Automate section and worked example steps 2 and 3 fixed.
- Clarified the confusing cover-page sentence in the cost estimate; cut three filler lines. Word count 4,591.
