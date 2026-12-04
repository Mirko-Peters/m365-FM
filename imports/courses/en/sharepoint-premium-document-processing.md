# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Premium Document Processing: 2026 Guide (50 characters) |
| Meta description | SharePoint Premium is now document processing for Microsoft 365. Setup, prices per page, autofill columns, models and Copilot in SharePoint compared. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/` |
| Main keyword | SharePoint Premium document processing |
| Search intent | Practical and commercial investigation: "What is left of SharePoint Premium and Syntex, how do I set up document processing, what does it cost per document, and how does it relate to Copilot in SharePoint?" Audience: Microsoft 365 and SharePoint admins, records and content managers, IT budget owners |
| Secondary keywords | Syntex rename, document processing for Microsoft 365, SharePoint autofill columns, pay-as-you-go document processing pricing, prebuilt invoice model SharePoint, unstructured document processing, taxonomy tagging, content assembly, document translation SharePoint, Copilot in SharePoint autofill, Copilot Credits SharePoint |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,926 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "SharePoint Premium document processing autofill columns guide 2026". Page one shows Microsoft Learn and Microsoft Support pages for autofill columns, older Tech Community posts that still use the SharePoint Premium name (2023 to 2025), a partner blog and a book appendix.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Overview of autofill columns" (updated April 23, 2026) | 1,200 | limits, file types, column types, accuracy notes | one service only; no cost example; no link to the Copilot in SharePoint path |
| learn.microsoft.com "Create autofill columns" (Copilot in SharePoint, updated September 25, 2026) | 1,000 | steps in Copilot in SharePoint, license behavior for new files | no comparison with the pay-as-you-go path; no budget advice |
| inogic.com "Modernizing Document Management in SharePoint with Autofill Columns" (February 2026) | 750 | worked example with four columns and prompts | no prices, no billing setup, no limits, no Copilot comparison, no review of wrong values |
| techcommunity.microsoft.com "Introducing SharePoint Premium" and summer update posts (2023 to 2024) | varies | product vision, launch details | outdated names and licensing; no current setup path |

**Gaps this article fills:** No ranking page explains, as of December 2026, what happened to the SharePoint Premium name, what each document processing service costs per page or document, how the pay-as-you-go path compares with autofill inside Copilot in SharePoint, and how to run a cost-controlled pilot. This article does that with a service table, the current setup path, cost arithmetic for two scenarios and a pilot checklist. Information architecture (content types, labels, flat sites) is the topic of unit 13 and is only touched here.

---

# SharePoint Premium Document Processing: What It Is Now, What It Costs and How to Set It Up

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** The AI content services once sold as Syntex and then as SharePoint Premium are now called document processing for Microsoft 365. Microsoft says the pay-as-you-go services "are now referred to as document processing services" and that their features "remain unchanged" [1]. You link an Azure subscription in the Microsoft 365 admin center, switch on services such as autofill columns, prebuilt invoice models, OCR or translation for selected sites, and pay per page, document or request [1][3][4]. If you have Microsoft 365 Copilot, autofill is also available through Copilot in SharePoint, where everyday autofill is included in the license and real-time autofill uses Copilot Credits [7][8].

> **Key takeaways**
> - "SharePoint Premium" is no longer a current product name on Microsoft Learn. The governance half (SharePoint Advanced Management) now comes with Copilot licenses, the processing half is "document processing services" [1][12].
> - Billing is pay-as-you-go through an Azure subscription and resource group in your tenant. There is no license commitment [1][3].
> - As of December 2026, autofill columns cost $0.005 per page, prebuilt models $0.01 per page, OCR $0.001 per page and content assembly $0.15 per document [4].
> - A promotional monthly capacity per tenant (for example 100 pages for autofill and unstructured processing combined) runs through December 2026 [5].
> - Autofill is limited to about 10 columns per library and files up to 65 pages, skips encrypted files and does not support Person, Location, Image or Lookup columns [6].
> - Microsoft warns: "AI-generated content might be incorrect. Be sure to check the column results" [6].

> **About this unit:** This is unit 12 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers how to automate document processing and make unstructured content ready for AI. The previous unit covers [SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/). The next unit covers [information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/).

## What happened to SharePoint Premium

The naming is the first source of confusion, so start there. As the first video of this unit explains, Microsoft started with Syntex as an AI content service and later marketed Syntex services and SharePoint Advanced Management together as SharePoint Premium. As of December 2026 those parts are named and licensed separately again:

| Former part of SharePoint Premium | What it is called and how it is licensed now |
|---|---|
| Pay-as-you-go AI services (autofill, models, OCR, translation, eSignature, content assembly, tagging) | "Document processing services", billed per use through Azure [1][4] |
| SharePoint Advanced Management (oversharing reports, lifecycle policies, RAC, RCD) | Copilot-related SAM features included when at least one Microsoft Copilot license is assigned; restricted site creation by apps needs the SAM Plan 1 add-on [12] |
| AI features inside libraries for Copilot users | Copilot in SharePoint: everyday features in the Copilot license, advanced work in Copilot Credits [8] |

The overview page on Microsoft Learn says: "The pay-as-you-go services previously offered under Microsoft Syntex are now referred to as document processing services. The features and functionality of these services remain unchanged" [1]. The Microsoft Learn overview does not mention SharePoint Premium at all [1].

Both videos of this unit use the old name. "SharePoint Premium (Syntex): Document Processing, Governance, Copilot" explains the idea with a useful picture: content experiences as the brain, processing as the muscles, governance as the doorman. The picture still works. Its licensing chapter does not; treat it as historical. The video also mentions content experiences such as a Business Documents app in Teams and a Document Portal for external parties. Microsoft announced both with SharePoint Premium in November 2023 [13], but we could not find them on the current document processing pages, so check your tenant before you plan around them. "SharePoint Premium: AI-Ready Content for Copilot" builds three scenarios: an unstructured model for invoices and receipts, a freeform model with taxonomy tagging for contracts, and image tagging with content assembly. Those models still exist. Its licensing and prerequisites chapter is outdated, and its governance part (Restricted Access Control, restricted content discovery) is now covered in [unit 11 on SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/).

## The document processing services at a glance

Microsoft lists ten services [1]. Prices are as of December 2026, from the pay-as-you-go pricing page [4].

| Service | What it does [1] | Billing unit and price (USD) [4] |
|---|---|---|
| Autofill columns | Uses large language models to extract or generate content into library columns | $0.005 per page, sheet, slide or file; one or more prompts per page cost the same |
| Prebuilt models | Extract information from contracts, invoices, receipts and other common types | $0.01 per page, per model applied |
| Structured and freeform models | Extract information from forms, letters, contracts and invoices | $0.05 per page (AI Builder credits used first, if allocated) |
| Unstructured models | Classify documents with varying layout and extract information | $0.005 per page |
| Optical character recognition | Extracts printed or handwritten text from images | $0.001 per page or image, processed again on every edit |
| Taxonomy tagging | Tags terms from term sets automatically | $0.05 per document |
| Image tagging | Finds, sorts and filters images in libraries | $0.001 per image |
| Content assembly | Generates repetitive documents such as contracts and letters | $0.15 per generated document |
| Document translation | Creates a translated copy that keeps the format | $15.00 per 1 million characters |
| eSignature | Sends signature requests while content stays in Microsoft 365 | $2.00 per request (up to 10 recipients) |

Three billing details are easy to miss [4]:

- Prebuilt, structured and unstructured models are charged per page "whether or not" a document is classified or an entity is extracted. Two models on a five-page upload count as 10 pages.
- Model training is free.
- Manual content assembly is free for users with an existing per-user license. Automated generation through Power Automate is charged.

The pricing page also notes that Microsoft announced a progressive end of AI Builder credits in October 2025 [4]. If you planned to run structured models on leftover AI Builder credits, plan the per-page price instead.

### Which model type fits which document

Microsoft distinguishes custom model types by how predictable the layout is [9]:

| Model type | Use when [9] | Classifies? |
|---|---|---|
| Unstructured | Letters, contracts and similar documents without a fixed layout but with recognizable phrases | Yes |
| Freeform | Data can appear anywhere, such as scanned letters, faxes or PDFs; no classification needed | No |
| Structured | Forms and invoices with a consistent layout | Not stated |
| Prebuilt | Contracts, invoices, receipts, sensitive information and simple documents | Ready-made, no training |

Models can be built as enterprise models in a content center and reused across sites, or as local models in one library [9]. For most admins the order is simple: try a prebuilt model first, use autofill when a prompt is enough, and train a custom model only when neither works.

## Setup: from billing to the first library

### Prerequisites

You need [2][3]:

- the SharePoint Administrator role (or Global Administrator, which Microsoft says should be limited to emergencies);
- an Azure subscription in the same tenant, with owner or contributor rights;
- an Azure resource group in that subscription (existing ones can be reused).

The Azure region you choose decides where your tenant ID and usage information, such as site names, are stored [3]. Pick it with your data residency rules in mind.

### Step 1: link billing

In the Microsoft 365 admin center [3]:

1. Select **Setup** and view **Billing and licenses**.
2. Select **Activate pay-as-you-go services**, then **Get started**.
3. On **Pay-as-you-go services**, open the **Billing** tab and select **Document processing services**.
4. Choose the Azure subscription, resource group and region.
5. Accept the terms of service and select **Save**.

You find the page again under **Settings** > **Org settings** > **Services** > **Pay-as-you-go services** [3].

### Step 2: switch on services for selected sites

On the same **Pay-as-you-go services** page, open the **Settings** tab, select **Document processing services**, select a service, choose the site options and select **Save** [2]. You can change these settings at any time [2].

Start with selected sites, not all sites. Once a service is enabled, any user in the organization can use it on the allowed sites, and you pay when it runs [1]. A pilot library with a named business owner shows you the real cost per document before anyone else can run models.

### Step 3: watch the cost

Usage appears in Azure **Cost Management** > **Cost analysis**. You can filter by product and by the tag **Site**, and usage can take up to 24 hours to appear [3]. The Microsoft page does not cover budgets and alerts [3]; set an Azure budget with an alert on the resource group yourself, so a surprise run on 50,000 scanned pages sends an email instead of an invoice.

### How to stop

To stop all charges, disconnect the Azure subscription: **Settings** > **Org settings** > **Pay-as-you-go services** > **Billing** > **Document processing services** > **Edit billing information** > **Disconnect Azure subscription** [3]. Do this when a pilot ends without a decision.

### The free capacity through December 2026

Organizations with pay-as-you-go billing get a monthly included capacity per tenant at no charge, through December 2026 [5]. Examples [5]:

| Service | Monthly included capacity [5] |
|---|---|
| Autofill columns and unstructured processing (combined) | 100 pages |
| Prebuilt document processing | 100 pages |
| Structured document processing | 100 pages |
| Optical character recognition | 2,500 pages |
| Image tagging | 2,500 images |
| Document translation | 1 million characters |
| Content assembly | 50 documents |
| Taxonomy tagging | 50 documents |
| eSignature | 5 requests |

Note the conflict: the autofill overview page still says the free trial runs "through June 2026" [6], while the newer promotion page says "through December 2026" [5]. Assume the offer ends on December 31, 2026, and do not size a production workload on it.

## Autofill columns in practice

Autofill columns are the service most admins meet first. A column gets a natural-language prompt. The service reads each file and writes the answer into the column [6]. Prompts can be extractive (pull a contract end date) or generative (write a two-sentence summary) [6]. Output is text only and cannot run a process, but you can trigger flows, views or labels from the saved value [6].

### Limits as of December 2026

| Limit | Value [6] |
|---|---|
| Columns per library | Up to 10 recommended |
| File size | Up to 65 pages recommended |
| Managed metadata | Up to 100 terms per term set |
| Text columns | 255 characters by default, up to 64K with **Allow unlimited length** |
| Supported column types | Text, multiple lines, number, yes/no, date and time, choice, hyperlink, currency, managed metadata |
| Not supported | Person or Group, Location, Image, Lookup |
| Not analyzed | Encrypted files |
| Not supported | Subsites, and the Site Pages, Site Assets, Style Library and form template libraries |

Two behaviors cause most support tickets. First, a changed document is reprocessed only when a user triggers it manually [6]. Second, encrypted files, for example files with a sensitivity label that applies encryption, are skipped [6]. If your contract library is encrypted by label, autofill will leave those rows empty.

Only users with enough library permissions can create or edit prompts [6]. The tenant setting in the Microsoft 365 admin center decides where the service is available [6].

### Check the results

Microsoft is direct: "AI-generated content might be incorrect. Be sure to check the column results" [6]. Build the check into the process:

- Test each prompt on ten real files before the library goes live.
- Keep a **Status** column visible. The processing status panel shows in progress, completed and failed files for the last 60 days, with the reason for each failure [10].
- Ask the business owner, not IT, to sign off the prompt wording.

## Two paths to autofill: pay-as-you-go or Copilot in SharePoint

Since Copilot in SharePoint started its general availability rollout on September 30, 2026, there are two ways to get autofill [8]. Microsoft notes that capabilities may still be reaching tenants as the rollout progresses [8].

| | Document processing (pay-as-you-go) | Copilot in SharePoint |
|---|---|---|
| Who can use it | Any user on sites where the admin enabled the service [1] | Users with a Microsoft 365 Copilot license [8] |
| How you set it up | Admin center service settings per site [2] | Library > Copilot in SharePoint > **Create autofill columns** [7] |
| Billing | $0.005 per page [4] | Everyday autofill included in the Copilot license; real-time or advanced autofill uses Copilot Credits [7][8] |
| New files from users without Copilot | Charged per page | Processed and covered by the Copilot license; not charged at the pay-as-you-go rate [7] |
| Limits | 10 columns, 65 pages, no encrypted files [6] | Column suggestions from up to 20 recent files; only English files are processed [7] |

In Copilot in SharePoint, the AI analyzes up to 20 recent files and suggests columns. You can test on up to 10 files, then save and apply [7]. New uploads are processed automatically, even when the uploader has no Copilot license [7]. Advanced autofill uses Copilot Credits and needs usage-based billing: an admin creates a spending policy in the Microsoft 365 admin center under **Copilot** > **Cost management** and selects **Advanced work in SharePoint**, and a site admin turns it on under **Settings** > **Site AI** [7][8]. If credits run out, autofill falls back to the capacity included with each user's Copilot license [7].

Decide per library which path you use. If the same library is connected to a pay-as-you-go meter and also has Copilot autofill columns, Microsoft says new files are covered by the Copilot license rather than charged at the pay-as-you-go rate [7]. Write the decision down, or two teams will build the same column twice. The Copilot cost settings themselves are covered in [unit 17 on Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/).

One more interaction with unit 11: on a site with Restricted Content Discovery, Copilot in SharePoint and AI actions do not appear [8]. Pay-as-you-go processing is a separate service and is not described as affected on that page.

## Why document processing matters for Copilot

Copilot and search answer better when files carry metadata. Microsoft says columns and content types "are the two most important metadata elements" for organizing documents in SharePoint, and that metadata "also helps with search" [11]. A contract library with a reliable end date, customer name and contract type column lets people filter, lets flows act and gives Copilot a cleaner set of files to ground on.

Document processing is one way to add that metadata at scale. It is not a replacement for a library design. If a library mixes invoices, holiday photos and meeting notes, autofill will fill columns with noise. Fix the structure first; that is the subject of the [unit 13 article on information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/).

## Worked example: an invoice library

**Situation.** A finance team receives about 2,000 supplier invoices per month as PDFs, on average two pages each. They want supplier, invoice number, amount and due date as columns, and a flow that routes invoices over 10,000 USD for approval.

**Choice.** Invoices are a prebuilt model type [9], so no training is needed. The admin enables prebuilt document processing for the finance site only [2].

**Cost as of December 2026.** 2,000 invoices × 2 pages = 4,000 pages per month. At $0.01 per page that is $40 per month for one model [4]. The first 100 pages each month are free through December 2026 [5]. If the team also adds two autofill columns for a summary and a cost center guess, that adds 4,000 × $0.005 = $20 per month, because autofill is charged per page regardless of the number of prompts [4]. If they apply a second prebuilt model to the same files, the page count doubles [4].

**Controls.** An Azure budget alert at $80 on the resource group. A weekly review of the failed files in the processing status panel [10]. A rule that a person checks every invoice over 10,000 USD before payment, because the extracted amount can be wrong [6].

**Result.** About $60 per month for structured invoice data that the approval flow and Copilot can use, with a clear owner and a cost ceiling.

## Worked example: policies in three languages

**Situation.** HR publishes 40 policies of about 25,000 characters each and needs German and French versions, updated twice a year.

**Cost.** 40 × 25,000 = 1,000,000 characters per language. Two languages are 2 million characters. At $15 per million characters, one full run costs $30 [4]. The included capacity of 1 million characters per month covers half of a run, but only in December 2026, the last month of the promotion [5].

**Controls.** The translated copy keeps the format [1], but HR legal still reviews each translation before it is published. Translation status appears in the same processing status panel as autofill [10].

## A safe pilot in six weeks

1. **Week 1:** Pick one use case with a business owner and a measurable pain (hours per month spent typing metadata). Link billing to a dedicated resource group [3].
2. **Week 2:** Enable one service for one site [2]. Write the prompts or choose the prebuilt model.
3. **Week 3:** Run on 50 historical files. Have the owner check every result.
4. **Week 4:** Fix prompts, set a budget alert, document which autofill path the library uses.
5. **Week 5:** Go live for new files. Watch failed files and cost daily.
6. **Week 6:** Compare cost per document with the hours saved. Decide: extend, change or disconnect [3].

**Checklist**

- [ ] Azure subscription, resource group and region approved [3]
- [ ] Budget owner and Azure budget alert in place
- [ ] One service, one site, one library
- [ ] Prompt text signed off by the business owner
- [ ] Ten sample files checked by hand [6]
- [ ] Decision recorded: pay-as-you-go or Copilot in SharePoint autofill [7][8]
- [ ] Encrypted files and unsupported column types identified [6]

## Common mistakes

- **Enabling services for all sites.** Every user on every site can then trigger paid processing [1].
- **Stacking models on the same files.** Each model applied counts its pages again [4].
- **Planning on the free capacity.** It is small (100 pages for autofill and unstructured combined) and ends after December 2026 [5].
- **Expecting changed files to update.** Reprocessing is manual [6].
- **Ignoring encryption.** Encrypted files are skipped [6].
- **Trusting the output without a check.** Microsoft itself says results can be wrong [6].
- **Using the 2023 licensing slides.** SharePoint Premium licensing advice in older videos and posts no longer applies [1][12].

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| Name | Document processing for Microsoft 365 (formerly Syntex, marketed as SharePoint Premium) | [1] |
| Billing | Pay-as-you-go through Azure; no license commitment | [1][3] |
| Setup role | SharePoint Administrator | [2][3] |
| Autofill price | $0.005 per page | [4] |
| Prebuilt model price | $0.01 per page per model | [4] |
| Structured or freeform | $0.05 per page | [4] |
| Free capacity | Monthly per tenant, through December 2026 | [5] |
| Autofill limits | 10 columns, 65 pages, no encrypted files | [6] |
| Copilot in SharePoint autofill | Included in Copilot license; advanced autofill uses Copilot Credits | [7][8] |
| Copilot in SharePoint GA | Rollout started September 30, 2026 | [8] |
| Not supported for Copilot in SharePoint | GCC, GCC High, DoD, air-gapped clouds, 21Vianet | [8] |
| Cost visibility | Azure Cost Management, up to 24 hours delay | [3] |

## FAQ

### Is SharePoint Premium still available?

The services still exist, but not under that name on Microsoft Learn. The pay-as-you-go services are now called document processing services, with unchanged features [1]. SharePoint Advanced Management, the governance part, comes with Microsoft Copilot licenses or as an add-on [12].

### How much does SharePoint autofill cost?

As of December 2026, $0.005 per page, sheet, slide or file through pay-as-you-go, no matter how many prompts run on that page [4]. With Microsoft 365 Copilot, everyday autofill in Copilot in SharePoint is included in the license and advanced autofill uses Copilot Credits [7][8].

### Do I need a license to use document processing?

No per-user license is needed. You link an Azure subscription and pay per use; any user can use services enabled on a site [1][3].

### Why are some files not processed by autofill?

Common reasons are encryption, unsupported column types (Person, Location, Image, Lookup), files over the recommended 65 pages, unsupported libraries or subsites [6]. The processing status panel shows the reason for each failed file [10].

### What is the difference between prebuilt and unstructured models?

Prebuilt models are ready to use for contracts, invoices, receipts, sensitive information and simple documents [9]. Unstructured models are custom models for documents without a fixed layout, and they also classify documents [9].

### Does autofill update when a document changes?

Not automatically in the pay-as-you-go service. A user must reprocess the file manually [6].

### How do I turn off document processing billing?

Disconnect the Azure subscription under **Settings** > **Org settings** > **Pay-as-you-go services** > **Billing** > **Document processing services** [3].

## Conclusion and next steps

SharePoint Premium as a brand is history. What remains is a set of per-use AI services that turn files into structured data, plus autofill inside Copilot in SharePoint for licensed users. The technology is useful, and the bill is predictable once you know the unit price and the page count. The risk is not cost explosions but unchecked output and libraries that were never designed for metadata.

Next steps:

1. Decide who owns the Azure budget and link billing to a dedicated resource group [3].
2. Pick one library with a clear pain and enable one service for that site only [2].
3. Calculate the monthly cost with the price table before go-live [4].
4. Decide per library whether autofill runs on pay-as-you-go or Copilot in SharePoint [7][8].
5. Continue with [unit 13 on information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/), and look back at [unit 11 on SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/) for the access side.

Related reading on m365.fm: [the three pillars of SharePoint Premium](https://www.m365.fm/community/u/mirko-p/blog/mastering-the-three-pillars-of-sharepoint-premium-brain-muscle-and-bouncer/) (background to the first video; licensing there is historical), [SharePoint metadata vs folders in the Copilot age](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-metadata-vs-folders-copilot-age/), [why metadata is the secret to better AI answers](https://www.m365.fm/community/u/mirko-p/blog/mastering-enterprise-rag-why-metadata-is-the-secret-to-better-ai-answers/), and the glossary entries [SharePoint Premium](https://www.m365.fm/entity/sharepoint-premium/), [SharePoint autofill columns](https://www.m365.fm/entity/sharepoint-autofill-columns/) and [intelligent document processing](https://www.m365.fm/entity/intelligent-document-processing/). The videos and the final test are on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown in the page footer.

1. Overview of document processing for Microsoft 365 (last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/microsoft-365/syntex/syntex-overview (S)
2. Set up pay-as-you-go services for SharePoint (document processing; last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/microsoft-365/syntex/set-up-microsoft-syntex (S)
3. Configure pay-as-you-go billing for document processing (last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/syntex-azure-billing?view=o365-worldwide (S)
4. Pay-as-you-go services and pricing (last updated June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/syntex-pay-as-you-go-services?view=o365-worldwide (S)
5. Try out pay-as-you-go document processing services (promotional included capacity; last updated July 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/promo-syntex?view=o365-worldwide (S)
6. Overview of autofill columns (last updated April 23, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/syntex/autofill-overview (S)
7. Create autofill columns (Copilot in SharePoint; last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-organize-files (S)
8. Get started with Copilot in SharePoint (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-get-started (S)
9. Overview of model types (document processing; last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/model-types-overview (S)
10. Monitor the activity status of files processed for autofill and translation (last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/processing-status-ai (S)
11. Information architecture in modern SharePoint (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/information-architecture-modern-experience (S)
12. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)
13. Introducing SharePoint Premium: the future of AI-powered content management and experiences (November 15, 2023). Microsoft Tech Community, SharePoint blog. https://techcommunity.microsoft.com/blog/spblog/introducing-sharepoint-premium-%E2%80%93-the-future-of-ai-powered-content-management-and/3981076 (S)

Competitor pages read for the competitive analysis (not cited in the article): inogic.com "Modernizing Document Management in SharePoint with Autofill Columns" (S).

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 12 "SharePoint Premium". Videos: E28PF-duA2M "SharePoint Premium (Syntex): Document Processing, Governance, Copilot" (name and licensing chapter outdated; "content experiences" such as a business documents app and document portals not found on current Learn pages, flagged), j1VYFR6VE-0 "SharePoint Premium: AI-Ready Content for Copilot" (models still current; licensing chapter outdated; governance part moved to unit 11).
- Boundaries: SAM features are unit 11; information architecture, content types and labels are unit 13; Copilot cost management settings are unit 17. This article links to them.
- Deviation from the governance guide (Unit 12): added the full price table [4], promotional capacity [5], billing prerequisites and disconnect path [3], model types [9], processing status panel [10] and the two-path comparison with Copilot in SharePoint autofill [7][8]. Re-verified the rename quote [1], setup path [2], autofill limits [6] and the metadata quote [11].
- Conflict: autofill overview [6] says the free trial runs "through June 2026"; the promotion page [5] (updated July 15, 2026) says "through December 2026". Text uses [5] and names the conflict.
- Our recommendation, not from a source: the six-week pilot, the Azure budget alert advice, both worked examples (arithmetic: 2,000 × 2 = 4,000 pages; 4,000 × $0.01 = $40; 4,000 × $0.005 = $20; 40 × 25,000 = 1,000,000 characters; 2M × $15/M = $30).
- The Syntex to SharePoint Premium history is attributed to the course video E28PF-duA2M, not to a source opened today.
- Volatile: all prices [4], promo end [5], Copilot in SharePoint billing and rollout [7][8], AI Builder credit end [4]. Recheck in January 2027.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 12 section of `microsoft-365-governance-guide.md`, the English video summaries of E28PF-duA2M and j1VYFR6VE-0, and 12 Microsoft Learn sources opened today.
- Internal links checked in repo data: course page (3x), units 11, 13, 17 (slugs from artikel-slugs.txt); blog keys mastering-the-three-pillars-of-sharepoint-premium-brain-muscle-and-bouncer, sharepoint-metadata-vs-folders-copilot-age, mastering-enterprise-rag-why-metadata-is-the-secret-to-better-ai-answers (data/sidebar_related.json); entities sharepoint-premium, sharepoint-autofill-columns, intelligent-document-processing, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 3,901.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Free capacity conflict re-checked: autofill overview [6] (footer April 23, 2026) still says "through June 2026"; promotion page [5] (July 15, 2026) says "through December 2026" and lists the same capacity table. Text keeps [5] and names the conflict; December 2026 is the offer's last month.
- All ten prices, the "whether or not" billing rule and the AI Builder note confirmed on [4]. Naming quote [1] confirmed.
- Business Documents app and Document Portal: sourced to the November 2023 SharePoint Premium announcement [13]; not found on current Learn pages, flag kept.
- SAM row in the naming table aligned with unit 11 and [12]: Copilot gives the Copilot-related features, restricted site creation by apps needs Plan 1.
- Copilot in SharePoint comparison: "same column and size limits" removed (not stated in [7]); GA date, billing, Credits fallback, Site AI and unsupported clouds confirmed [7][8].
- Word count (`wc -w`, H1 to end of conclusion): 3,921.

### Round B: critic/SEO/expert 2026-12-04

- Prev/next links, About box, meta lengths (50/151), 7 FAQs and 2 course page links checked. SAM is only mapped in one table row and points to unit 11.
- Translation example: the free capacity now only applies in December 2026, so the sentence says so. Word count: 3,926.
