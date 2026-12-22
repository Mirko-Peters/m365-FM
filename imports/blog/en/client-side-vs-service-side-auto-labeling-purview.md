---
title: "Client-Side vs Service-Side Auto-Labeling in Microsoft Purview"
summary: "Client-side vs service-side auto-labeling: Office apps label new content as users work; policies label SharePoint, OneDrive and Exchange in the service."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [auto-labeling, sensitivity-labels, purview, trainable-classifiers, sensitive-information-types]
video: c8i0TmpDz6Q
video_title: "The Death of Manual Tagging   Real Time AI for Microsoft Purview"
video_date: 2026-10-20
keypoints:
  - "Client-side auto-labeling is a label setting that applies or recommends a sensitivity label in Word, Excel, PowerPoint and Outlook while the user works."
  - "Service-side auto-labeling is a policy that labels files in SharePoint and OneDrive and email in transit in Exchange, independent of the user's app version."
  - "Only service-side auto-labeling policies can label files that are already stored at rest in SharePoint and OneDrive."
  - "An auto-labeling policy must run at least one simulation before it can label content, and a simulation can take 12 hours to complete."
  - "The documented ceiling is 500,000 automatically labeled SharePoint and OneDrive files per tenant per day across all policies, and actual throughput can be lower."
  - "Microsoft 365 E3 and Business Premium cover manual labeling only. Automatic labeling needs a higher entitlement such as Microsoft 365 E5 or E5 Compliance."
faq:
  - q: "Does service-side auto-labeling overwrite a label that a user applied manually?"
    a: "Not by default. A policy can be configured to replace a manually applied label with lower priority, but it never replaces a manual label with higher priority. The client-side label setting never overrides a manual label."
  - q: "Can auto-labeling label emails that are already sitting in mailboxes?"
    a: "No. Exchange auto-labeling policies evaluate messages in transit as they are sent or received. Emails at rest in mailboxes are not evaluated, so old mail stays as it is."
  - q: "Can I improve a custom trainable classifier after publishing it?"
    a: "Not in place. Microsoft Learn states that retraining published custom classifiers isn't supported. To improve accuracy, you remove the classifier and start over with larger sample sets, so plan your seed content carefully."
  - q: "Do trainable classifiers work on encrypted files?"
    a: "No. Classifiers only work with items that aren't encrypted. Content that is already encrypted without a label needs a different approach before a classifier can evaluate it."
  - q: "Why is the Auto-labeling page missing in my Purview portal?"
    a: "Auto-labeling policies aren't available in all regions. If your tenant's region isn't supported, the Auto-labeling page isn't visible in the Microsoft Purview portal. Licensing is the second thing to check."
---

Client-side vs service-side auto-labeling in Microsoft Purview comes down to where the label decision happens. Client-side auto-labeling is a label setting that runs inside Word, Excel, PowerPoint and Outlook while a user edits or writes. Service-side auto-labeling is a policy that runs in SharePoint, OneDrive and Exchange, without the user. Client-side catches new content as it is created; service-side covers files already at rest and email in transit. To replace manual labeling at scale, you usually need both.

## What is the difference between client-side and service-side auto-labeling?

Client-side auto-labeling is a setting on the sensitivity label itself, called **Auto-labeling for files and emails**. Service-side auto-labeling is a separate **auto-labeling policy** that the service runs against stored files and mail flow.

| Feature | Client-side (label setting) | Service-side (auto-labeling policy) |
|---|---|---|
| Where it runs | Word, Excel, PowerPoint, Outlook | SharePoint, OneDrive, Exchange |
| Depends on app version | Yes | No |
| Recommend a label instead of applying it | Yes | No |
| Labels files already at rest | No | Yes |
| Restrict by location | No | Yes |
| Exceptions and nested AND/OR/NOT logic | No | Yes |
| PDF files | No | Yes |
| Simulation mode | No | Yes |
| Label incoming email | No | Yes |
| Apply visual markings | Yes | Email only |
| Replace a lower-priority manual label | No | Yes (configurable) |

### How does client-side auto-labeling work?

Client-side auto-labeling applies or recommends a label while the user edits a document or writes an email. With automatic labeling, the user sees a notification in the Office app. With a recommendation, the user can accept or dismiss it. Microsoft notes that not all client apps support it, and it only acts on content that someone opens and edits. It never overrides a label the user applied manually.

My rule of thumb: start with recommendations. Users learn what the label means, and you see from their responses whether your conditions are too broad before you switch to forced labeling.

### How does service-side auto-labeling work?

Service-side auto-labeling evaluates content in the service, so it works no matter which Office version a user runs. It can label files that are already stored in SharePoint and OneDrive, and it labels email as it is sent or received in Exchange. A policy can't label anything until it has run at least one simulation, and a simulation can take 12 hours to complete.

The limits matter for planning:

- **Throughput:** the absolute maximum is 500,000 automatically labeled SharePoint and OneDrive files per tenant per day, across all policies. Microsoft says actual throughput can be lower.
- **Policies:** up to 100 auto-labeling policies per tenant.
- **Scope:** up to 1,000 explicitly included or excluded SharePoint sites, or 100 OneDrive users or groups, per policy. The default setting of **All** is exempt.
- **File types:** Word, Excel, PowerPoint and PDF. PDF labeling must be enabled for the tenant, or PDFs are skipped.
- **Open files:** files that are open in a session at run time aren't labeled.

## When should you use client-side or service-side auto-labeling?

Use client-side auto-labeling when you want users involved: it recommends a label at the moment of creation and teaches users what each label means. Use service-side auto-labeling when you need coverage that doesn't depend on users or app versions: existing files in SharePoint and OneDrive, incoming and outgoing email, and PDFs.

| Your goal | Use |
|---|---|
| Label new documents while users write them | Client-side |
| Recommend a label and let the user decide | Client-side |
| Label existing files in SharePoint and OneDrive | Service-side |
| Label email as it is sent or received | Service-side |
| Test conditions before anything is labeled | Service-side (simulation) |
| Target specific sites or users | Service-side |

The two methods don't compete. Client-side handles new content where it is created, and service-side cleans up what is already stored. Setting up a policy step by step, including simulation, permissions and rollout order, is a separate how-to topic.

Licensing applies to both. Microsoft 365 E3 and Business Premium include manual labeling, but per Microsoft Learn, "manual labeling entitlement doesn't include automatic labeling." Many tenants stay manual for that reason, not because automation is technically hard. A default label helps, but it is a guess, not a classification. For how library defaults behave, see [default sensitivity labels for SharePoint libraries](https://www.m365.fm/community/u/mirko-p/blog/default-sensitivity-labels-sharepoint-libraries-how-they-work/).

## Do both methods use the same conditions?

Yes, at the core. Both detect content with sensitive information types and trainable classifiers. Service-side policies add sharing, file property and Exchange-specific conditions on top.

**Sensitive information types** are pattern-based detectors, such as credit card or passport numbers, with instance counts and confidence levels. They are fast and predictable, which makes them right for structured data. The [sensitive information types entity page](https://www.m365.fm/entity/sensitive-information-types/) covers related topics.

**Trainable classifiers** identify content by meaning rather than by pattern. Microsoft describes them as suited to "content that can't be easily identified using either the manual or automated pattern-matching methods." Microsoft ships pretrained classifiers, and you can build custom ones from positive and negative seed content. Custom classifiers support English only, classifiers only work on items that aren't encrypted, and retraining a published custom classifier isn't supported.

My recommendation: use sensitive information types for structured identifiers and reserve trainable classifiers for unstructured content like contracts, strategy memos or source code, where no single pattern defines "sensitive."

## What does neither method cover?

Auto-labeling doesn't cover everything. Plan for these gaps:

- Exchange policies don't evaluate emails already stored in mailboxes.
- When an email attachment matches, the email gets the label, not the attachment.
- Service-side policies apply visual markings to email only, not to documents in SharePoint or OneDrive.
- A policy never replaces a manually applied label that has higher priority. Removing labels in SharePoint and OneDrive is a separate policy setting, and removing a label that applies encryption also removes the encryption.

If a policy finished and files still look unlabeled, work through the [Purview auto-labeling checklist](https://www.m365.fm/community/u/mirko-p/blog/purview-auto-labeling-did-not-label-files-checklist/). Labels also shape what Copilot can reach, covered in [how Copilot treats sensitivity labels on SharePoint files](https://www.m365.fm/community/u/mirko-p/blog/how-copilot-treats-sensitivity-labels-sharepoint-files/). The [auto-labeling entity page](https://www.m365.fm/entity/auto-labeling/) collects related topics.

## Sources

- https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically
- https://learn.microsoft.com/en-us/purview/trainable-classifiers-learn-about
