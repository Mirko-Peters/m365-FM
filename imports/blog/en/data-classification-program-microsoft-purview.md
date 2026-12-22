---
title: "Data Classification in Microsoft Purview: How to Build a Program"
summary: "Data classification in Microsoft Purview works when defaults and auto-labeling do the work: a short label taxonomy, a tested pilot and real metrics."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [data-classification, sensitivity-labels, auto-labeling, purview, sensitive-information-types, trainable-classifiers]
video: 9O7NmUXBV6U
video_title: "Why Most Data Classification Programs Fail (and How to Fix It)"
video_date: 2026-11-27
keypoints:
  - "Most data classification programs fail because they depend on users picking the right label for every file, which does not scale."
  - "Microsoft suggests starting with label names such as Personal, Public, General, Confidential and Highly Confidential if no taxonomy exists yet."
  - "A label policy can set a default label for documents, emails and meeting invites, new containers and Power BI content."
  - "By default, users must give a justification when they remove a label or replace it with a lower-priority label on files, emails and meetings."
  - "Service-side auto-labeling simulation can take 12 hours, and throughput is capped at 500,000 SharePoint and OneDrive files per tenant per day."
  - "Activity explorer reports on up to 30 days of label activity, so export or review the data on a fixed schedule."
  - "My rule of thumb: measure coverage, correctness and incidents. Coverage alone proves nothing about protection."
faq:
  - q: "How many sensitivity labels should a data classification program have?"
    a: "Microsoft Learn gives no fixed number, but its suggested starting set has five names: Personal, Public, General, Confidential and Highly Confidential. My recommendation is four or five top-level labels, with sublabels only where enforcement really differs, for example encryption for a named group."
  - q: "Should we encrypt every label above Public?"
    a: "No. Encryption can break older clients, third-party scanners and partner workflows if you roll it out broadly without testing. Start with encryption on the top tier, use markings and DLP for the middle tier, and add encryption to more labels once your client and partner test matrix shows it works."
  - q: "Will auto-labeling overwrite labels that users applied?"
    a: "Not by default. Microsoft states that a manually applied label is not replaced by automatic labeling. For auto-labeling policies this is configurable: you can let the policy override a manually applied label that has a lower priority."
  - q: "Do I need a pilot if Microsoft can create default labels for me?"
    a: "Yes. Default labels save setup time, but they don't tell you whether your users understand the names or whether encryption breaks a business process. Publish the labels through a policy scoped to a small pilot group first, then widen the scope once the results meet the targets you agreed on."
  - q: "Where do I see whether labels are correct?"
    a: "Use Content Explorer, now shown as classic next to the newer Data Explorer, to list labeled items and open samples if you hold the content viewer role. Counts can take up to seven days to update, and up to 14 days for SharePoint files, so don't judge a change after one day."
---

Data classification in Microsoft Purview means finding sensitive content with sensitive information types, trainable classifiers and exact data match, then tagging it with sensitivity labels. A program built on it works when the platform, not the user, makes most labeling decisions: a short label taxonomy, default labels, auto-labeling for content that gives itself away, and checks on whether labels are correct. A program that only asks users to label files ends up with high label counts and little protection.

This guide covers the decisions in order: classification building blocks, taxonomy, encryption, defaults, automation and measurement.

## What does data classification in Microsoft Purview include?

Classifiers find sensitive content; sensitivity labels record the decision and can enforce protection.

| Building block | What it does | Example |
|---|---|---|
| Sensitive information types | Detect patterns with regular expressions, keywords and checksums | Credit card numbers |
| Trainable classifiers | Recognize a kind of document after learning from examples | Agreements, resumes |
| Exact data match | Match exact values from your own sensitive information source table | Social Security numbers plus names from an HR table |
| Sensitivity labels | Tag content, optionally with markings or encryption | Confidential |

## Why do most data classification programs fail?

Most programs fail because they assume users will classify correctly on request. A busy person picks the first label in the list or skips the prompt.

A dashboard then shows many labeled items. But a label without enforcement is only metadata. Microsoft notes that the label is stored in clear text in the file and email metadata. That makes it readable for other systems, but it does not restrict anyone by itself. If a site is open to the whole company, a file labeled Confidential without encryption is still open to the whole company. That's why [permission cleanup and labels belong in the same plan](https://www.m365.fm/community/u/mirko-p/blog/sensitivity-labels-or-permission-cleanup-what-comes-first/).

My recommendation: treat [data classification](https://www.m365.fm/entity/data-classification/) as system behavior. Defaults apply a sensible label, detection corrects it and users handle the exceptions.

## How do you design a sensitivity label taxonomy?

Design labels around handling rules, not departments, and keep the list short. If no taxonomy exists, Microsoft suggests starting with Personal, Public, General, Confidential and Highly Confidential.

Rules that hold up in real tenants:

- **Label by handling, not by owner.** "Finance" is a department, not a rule. Departmental labels age badly with every reorganization.
- **Plain names.** A new hire should understand every label on day one. "Level 3 Restricted" tells a stranger nothing.
- **Tooltips with examples.** Microsoft recommends a tooltip per label with specific examples, short enough that people read it.
- **Sublabels only for different enforcement.** A sublabel doesn't inherit settings from its parent except the color, and the parent can't be applied by itself. If two sublabels do the same thing, merge them.
- **Order matters.** The most restrictive label goes at the bottom of the list, because the order sets label priority.

Before you lock the taxonomy, give a few hundred real documents to future users and let them label each one. Where answers differ, the labels are unclear.

## Which labels should apply encryption?

Encrypt the top tier first and mark the middle tiers without encryption. Encryption is the setting that turns a label into access control, and also the one that causes the most support tickets.

| Label | Typical content | Protection (starting point) |
|---|---|---|
| Public | Press releases, job postings | No marking, no encryption |
| General | Meeting notes, internal how-tos | Optional footer, default label |
| Confidential | Contracts, pricing, customer lists | Marking plus DLP on external sharing |
| Highly Confidential | M&A plans, unreleased financials | Marking plus encryption for defined groups |

Microsoft's secure-by-default deployment model follows a similar path. It starts with a SharePoint default of Confidential\All employees without encryption, uses DLP to prevent external sharing, and adds encryption to that label in a later milestone.

Before any label encrypts, build a test matrix: Windows, Mac, iOS, Android and web clients (including the oldest version you support) against open, edit, co-author, external email, print, backup restore and eDiscovery search. Also decide who can recover encrypted content when an owner leaves.

## How do default labels and mandatory labeling fit into a data classification program?

A default label decides what most content carries, because most people keep what is already there. A label policy can set separate defaults for documents, emails and meeting invites, new containers and Power BI content.

Treat each surface as its own decision. My rule of thumb: General as the document default, a lighter approach for email, and container labels where whole sites need the same rules. For SharePoint libraries, see [how default library labels work](https://www.m365.fm/community/u/mirko-p/blog/default-sensitivity-labels-sharepoint-libraries-how-they-work/).

Mandatory labeling requires a label before users can save files, send email or meeting invites, or create groups and sites. Turn it on after the pilot, once defaults cover most cases, and test service accounts and flows first, because they create content with no person to answer the prompt. Justification for removing or lowering a label is on by default for files, emails and meetings. Read those reasons: they show where the taxonomy fails.

## How do you roll out auto-labeling in Microsoft Purview?

Roll out auto-labeling narrowly, in simulation first, and widen it only after the matches look right. Purview supports client-side labeling in Office apps, which can recommend or apply a label, and service-side auto-labeling policies for SharePoint, OneDrive and Exchange, which can't recommend. The [client-side vs service-side comparison](https://www.m365.fm/community/u/mirko-p/blog/client-side-vs-service-side-auto-labeling-purview/) covers the details.

Numbers from Microsoft Learn that affect your schedule:

- Simulation can take 12 hours and supports up to 20,000,000 matched files per policy.
- Absolute maximum throughput is 500,000 auto-labeled SharePoint and OneDrive files per tenant per day, across all policies, and actual throughput can be lower.
- A tenant can have up to 100 auto-labeling policies.
- Manually applied labels are not replaced by default.

Detection order that works: built-in [sensitive information types](https://www.m365.fm/entity/sensitive-information-types/) first, trainable classifiers for documents without a fixed pattern, exact data match where precision matters most. Use high confidence levels for policies that apply labels on their own.

## How do you measure data classification in Microsoft Purview?

Measure three things: coverage, correctness and incidents. Coverage is the share of content with a label. Correctness is the share with the right label. Incidents are sensitive files that ended up where they shouldn't.

- **Activity explorer** shows label applied, changed (upgraded, downgraded or removed) and auto-labeling simulation events from the unified audit log, for up to 30 days.
- **Content Explorer** (now listed as classic next to Data Explorer) shows a snapshot of labeled items. Counts can take up to seven days to update, and up to 14 days for SharePoint files.
- **Sampling:** open a few hundred labeled items with their owners and check whether the label fits.

My recommendation: agree on failure thresholds before the pilot, such as a maximum wrong-label rate in samples.

## Sources

- [Get started with sensitivity labels](https://learn.microsoft.com/en-us/purview/get-started-with-sensitivity-labels)
- [Learn about sensitivity labels](https://learn.microsoft.com/en-us/purview/sensitivity-labels)
- [Apply a sensitivity label to content automatically](https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically)
- [Secure by default with Microsoft Purview](https://learn.microsoft.com/purview/deploymentmodels/depmod-securebydefault-intro)
- [Learn about data classification](https://learn.microsoft.com/en-us/purview/data-classification-overview)
- [Get started with activity explorer](https://learn.microsoft.com/en-us/purview/data-classification-activity-explorer)
- [Get started with Content Explorer](https://learn.microsoft.com/en-us/purview/data-classification-content-explorer)
