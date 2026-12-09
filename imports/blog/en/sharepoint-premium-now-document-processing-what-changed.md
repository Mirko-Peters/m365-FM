---
title: "SharePoint Premium Is Now Document Processing: What Changed"
summary: "SharePoint Premium has split: former Syntex content AI is now pay-as-you-go document processing, and governance sits in SharePoint Advanced Management."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [sharepoint-premium, intelligent-document-processing, sharepoint-autofill-columns, sharepoint-advanced-management, microsoft-365-archive, pay-as-you-go-pricing]
video: "E28PF-duA2M"
video_title: "Stop Wasting Time How SharePoint Premium Syntex Automates Document Processing, Governance & Copilo"
video_date: 2026-10-29
keypoints:
  - "Microsoft Learn now calls the former Syntex pay-as-you-go services document processing services. Features and functionality are unchanged."
  - "Document processing for Microsoft 365 is a set of pay-as-you-go services billed through an Azure subscription in the same tenant."
  - "The services include autofill columns, OCR, translation, eSignature, content assembly, image tagging, taxonomy tagging, and prebuilt, structured, freeform, and unstructured models."
  - "SharePoint Advanced Management features that support Copilot are available once at least one Microsoft Copilot license is assigned in the tenant."
  - "Microsoft 365 Archive and Microsoft 365 Backup are billed on the same pay-as-you-go setup as storage services."
  - "Microsoft states that none of your organization's data is used to train its AI models when you use prebuilt or custom document processing models."
faq:
  - q: "Do I need to buy a SharePoint Premium license?"
    a: "For the content AI part, no. Microsoft Learn describes document processing as pay-as-you-go services you use without any license commitment or upfront purchase, once an admin links an Azure subscription. Governance features come with SharePoint Advanced Management: the SAM features that support Copilot are available once at least one Microsoft Copilot license is assigned, and restricted site creation by apps requires the SAM Plan 1 add-on."
  - q: "Do existing Syntex models and autofill columns keep working after the rename?"
    a: "Yes. Learn states that the pay-as-you-go services previously offered under Microsoft Syntex are now referred to as document processing services and that their features and functionality remain unchanged. Nothing on Learn says you need to rebuild models or libraries because of the rename."
  - q: "Is there still a free trial for document processing?"
    a: "Learn mentions included no-cost capacity for selected services through June 2026 for tenants with pay-as-you-go billing set up. That window has ended, so plan every pilot as billable usage and set an Azure budget before you start."
  - q: "What happens to structured models that used AI Builder credits?"
    a: "Learn says AI Builder credits allocated to the environment are used first for structured and freeform processing. It also notes that Microsoft announced a progressive end of AI Builder credits in October 2025, so expect those workloads to move to pay-as-you-go billing."
  - q: "Who can turn on document processing services?"
    a: "A SharePoint Administrator or Global Administrator sets them up in the Microsoft 365 admin center. The person also needs Owner or Contributor rights on the Azure subscription used for billing. Microsoft recommends the least privileged role, so use SharePoint Administrator."
---

SharePoint Premium no longer exists as a single product on Microsoft Learn. Its content AI services, which started as Microsoft Syntex, are now called **document processing for Microsoft 365**, a set of pay-as-you-go services billed through Azure. The governance side lives in [SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/). The features themselves are unchanged. What changed is the name and how you pay.

If you read older blog posts or watched demos from the Syntex era, you will meet three names for overlapping things: Syntex, SharePoint Premium and SAM. This article maps those names to what Microsoft documents today, so you can plan without chasing labels.

## What is SharePoint Premium (Syntex) called now?

Microsoft Learn uses **document processing for Microsoft 365** for the content AI services. Learn states it directly: "The pay-as-you-go services previously offered under Microsoft Syntex are now referred to as document processing services. The features and functionality of these services remain unchanged."

Learn defines document processing for Microsoft 365 as a suite of AI-powered content management services, paid as you go "without the need for upfront licensing commitments." The current Learn pages I checked for document processing and for SAM licensing no longer mention SharePoint Premium at all.

| Name you see in older material | Where it lives today | How it is paid |
|---|---|---|
| Microsoft Syntex content AI | Document processing for Microsoft 365 | Pay-as-you-go via Azure subscription |
| SharePoint Premium (content processing) | Document processing for Microsoft 365 | Pay-as-you-go via Azure subscription |
| SharePoint Premium (governance), SAM | SharePoint Advanced Management | Included with Copilot licenses or Plan 1 add-on |
| Syntex archive and backup | Microsoft 365 Archive, Microsoft 365 Backup | Pay-as-you-go storage meters |

My recommendation: stop using "SharePoint Premium" in internal docs and license requests. Name the specific service, because that is how billing and admin settings are organized.

## Which SharePoint Premium features are still available?

Learn lists ten document processing services that can be turned on: autofill columns, document translation, eSignature, optical character recognition, content assembly, image tagging, prebuilt document processing, structured and freeform document processing, taxonomy tagging and unstructured document processing.

The building blocks fall into three groups:

- **Metadata from files.** Autofill columns use large language models to extract, summarize, or generate content from files and save it to a library column. Taxonomy tagging and image tagging add terms and tags automatically.
- **Extraction models.** Five prebuilt models (contracts, invoices, receipts, sensitive information, simple document) need no training. Structured, freeform and unstructured models are custom models you train on your own example files.
- **Document creation and handling.** Content assembly creates Word or PDF documents from templates, OCR makes images searchable, translation converts documents, and eSignature sends signature requests.

Some features from older SharePoint Premium marketing, such as the Business Documents app, the document portal and the 400-file-type viewer, do not appear in the current document processing documentation hub. My rule of thumb: if a feature has no current Learn page, don't build a plan around it.

## How is SharePoint Premium billed now?

Every document processing service is billed per use through an Azure subscription. Each service has its own meter, so costs scale with volume rather than with users.

| Service | Billing unit (per Learn) |
|---|---|
| Autofill columns | Pages, sheets, slides or files processed |
| Prebuilt, structured and freeform models | Pages processed (PDF or image) |
| Content assembly | Documents created from templates |
| Taxonomy tagging | Documents processed |
| Document translation | Characters processed |
| eSignature | Signature requests (up to 10 recipients each) |
| Microsoft 365 Archive | GB per month, only when archived plus active storage exceeds the tenant's SharePoint storage limit |

Two details matter for planning. Content assembly does not charge users with an existing per-user license for manual document generation, but automated generation through Power Automate is charged. And Microsoft announced a progressive end of AI Builder credits in October 2025, which affects structured and freeform models that used those credits first.

### How do you turn on document processing services?

You need an Azure subscription and resource group in the same tenant, Owner or Contributor rights on that subscription, and the SharePoint Administrator role. In the Microsoft 365 admin center, go to **Setup**, in the **Billing and licenses** section select **Activate pay-as-you-go services**, then **Get started**. On the **Billing** tab, select **Document processing services**, choose subscription, resource group and region, accept the terms and select **Save**.

Later changes are under **Settings** > **Org settings** > **Services** > **Pay-as-you-go services**.

## What happened to the governance part of SharePoint Premium?

Governance features belong to SharePoint Advanced Management. If an organization assigns at least one Microsoft Copilot license, SharePoint admins get the SAM features that support a Copilot deployment. That includes data access governance and permission state reports, site access reviews, restricted access control, restricted content discovery, inactive site and site ownership policies and the block download policy.

Restricted site creation by apps is the exception: Learn says it requires the SharePoint Advanced Management Plan 1 add-on. For a full breakdown, read [what SharePoint Advanced Management covers and what it does not](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-advanced-management-what-it-covers-and-what-it-does-not/).

Old project sites are handled by Microsoft 365 Archive, which is billed per GB on the same pay-as-you-go setup once archived plus active storage exceeds your SharePoint storage limit. See [how to archive a SharePoint site without losing the content](https://www.m365.fm/community/u/mirko-p/blog/archive-sharepoint-site/).

## Does SharePoint Premium help Microsoft 365 Copilot?

Indirectly, yes. Copilot answers better when files carry reliable metadata such as vendor, amount or expiry date, and document processing fills those columns automatically. Governance features keep Copilot from surfacing files people should not see.

There are limits. Autofill columns process new or uploaded files; Learn says bulk processing for existing files will come in a future release, and changes are captured only when a file is reprocessed manually. Learn also warns that "AI-generated content might be incorrect," so check results before workflows depend on them.

On data use, Learn states that none of your organization's data is used or transferred by Microsoft to train AI models.

My recommendation: start with one high-volume document type, such as invoices, and a prebuilt model. Set an Azure budget alert, measure pages processed for a month, and only then add custom models. Pair it with the governance steps in this [Copilot readiness checklist for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/a-copilot-readiness-checklist-for-sharepoint/).

## Sources

- [Document processing for Microsoft 365 documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/)
- [Overview of document processing for Microsoft 365 (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/syntex-overview?view=o365-worldwide)
- [Pay-as-you-go services for document processing (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/syntex-pay-as-you-go-services?view=o365-worldwide)
- [Set up pay-as-you-go billing for document processing (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/syntex-azure-billing?view=o365-worldwide)
- [Overview of prebuilt models (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/prebuilt-overview?view=o365-worldwide)
- [Overview of autofill columns (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/autofill-overview?view=o365-worldwide)
- [SharePoint Advanced Management (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/advanced-management)
- [SharePoint Advanced Management features in Microsoft Copilot licenses (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-licensing)
