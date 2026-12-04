# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Purview Data Classification That Works (48 characters) |
| Meta description | Why data classification programs fail and how Purview classifiers, EDM, fingerprints and trainable classifiers replace manual tagging. As of Dec 2026. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-classification/` |
| Main keyword | Microsoft Purview data classification |
| Search intent | Practical: "How do I classify sensitive data in Microsoft 365 reliably without relying on users to tag every file, and which Purview classifier fits which content?" Audience: security, compliance and data protection practitioners |
| Secondary keywords | Purview classifiers, sensitive information types, trainable classifiers, exact data match, document fingerprinting, data explorer, content explorer, activity explorer, on-demand classification, false positives, manual labeling adoption |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,551 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft Purview data classification trainable classifiers sensitive information types content explorer" and "Microsoft Purview data classification best practices why classification projects fail". Page one is Microsoft Learn (the classifiers overview, trainable classifier pages, training modules "Implement data classification of sensitive information", the Data Map classification best practices page and the deployment model "Reduce false positives") plus a few consulting blogs.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Learn about Microsoft Purview classifiers" (September 30, 2026) | current list of classification types, new Classifiers page, permissions | reference only, no decision help on which classifier to use |
| learn.microsoft.com trainable classifier pages (2026) | seed sample numbers, workflow | no link to program design or measurement |
| learn.microsoft.com "Reduce false positives by using SITs and advanced classifiers" (April 3, 2026) | tuning ideas | short, no worked example |
| Data Map "classification best practices" | data estate classification | about the Data Map, not Microsoft 365 content |
| Consulting blogs | general best practices | often still say "content explorer" only, rarely give limits or licensing |

**Gaps this article fills:** No ranking page explains why classification programs fail in practice and then maps each kind of content to the right Purview classifier with its limits. This article does both, adds the three numbers that show whether classification works (coverage, correctness, protection), gives the current limits and licensing as of December 2026, and walks through a worked example. Label design is left to unit 3 and auto-labeling policies to unit 15.

---

# Microsoft Purview Data Classification: Why Programs Fail and How Classifiers Replace Manual Tagging

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Purview data classification finds sensitive content with classifiers instead of asking users to tag every file. Purview offers sensitive information types, named entities, exact data match, trainable classifiers, credentials, document fingerprinting and OCR [1]. Programs fail when they rely on users alone. They work when each kind of sensitive content gets the right classifier, the results are tuned against real samples, and the classifications drive DLP, labels and retention.

> **Key takeaways**
> - Manual tagging is a hope, not a control. Use it for judgment calls and let classifiers handle the patterns.
> - Pick the classifier by content: patterns (SITs), your own records (exact data match), standard forms (fingerprints), document types without fixed patterns (trainable classifiers) [1][2][5][6][3].
> - Confidence levels are numbers: low 65, medium 75, high 85. High confidence means fewer false positives but more misses [2].
> - Custom trainable classifiers need at least 50 positive and 150 negative samples, support English only and cannot be retrained after publishing [3][4].
> - Data explorer shows what is classified; counts can take up to 7 days, 14 for SharePoint files [7]. On-demand classification scans old content that was never classified [8].
> - Measure coverage, correctness and protection. A tenant with 90 percent label coverage can still protect very little.

> **About this unit:** This is unit 2 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers how Purview finds sensitive data. The previous unit gave you the [Purview map and posture tools](https://www.m365.fm/learn/course/data-security-compliance-professional/what-is-microsoft-purview/). The next unit covers [sensitivity label design](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/).

## Why most classification programs fail

The story is familiar. A workshop agrees on a taxonomy, labels are published, an email goes out, then nothing happens. Six months later most files have no label, or the same one because it is first in the list.

The first video in this unit, "Why Most Data Classification Programs Fail (and How to Fix It)", describes this pattern well. Its core argument: the program assumes that users classify correctly because they were asked nicely. Someone finishing a spreadsheet at 5 pm must read a list of labels, recall a policy seen once and pick correctly, for every file, every year. In the video's words, that is not control, that is hope.

The result is one of two failures:

1. **People skip the choice.** Files stay unclassified. DLP, retention and Copilot protections that depend on classification never trigger.
2. **People pick the easiest option.** The report shows high coverage, but the labels are wrong. This failure is worse because the dashboard looks like success.

The second video, "The Death of Manual Tagging: Real Time AI for Microsoft Purview", claims that manual labeling reaches only about 30 percent adoption in average organizations, so about 70 percent of intellectual property stays invisible to security tools. We could not find a Microsoft source for these numbers, so treat them as the presenter's estimate. The direction is consistent with what most practitioners see: if classification depends only on users, most sensitive content stays unclassified.

There is a third, quieter failure: **classification without consequence**. As the first video puts it, a label without enforcement is only a sticker.

### What "works" means: three numbers

The first video proposes three measures. They are useful because they separate activity from protection:

| Measure | Question | How to get it |
|---|---|---|
| Coverage | How many items in sensitive locations are classified or labeled? | Data explorer per location, not as a tenant average |
| Correctness | How many classified items carry the right classification? | Quarterly sample, for example 100 items, reviewed by someone who knows the content |
| Protection | How many items that need protection are encrypted, in a protected container or under a policy? | Compare classification counts with DLP, label and retention coverage |

The video's example: a tenant can have 90 percent coverage but a protection rate under 20 percent. The gap is the real risk. Also track coverage per location. An average hides the one finance library that sits at 10 percent.

## The Purview classification toolbox

Microsoft's classifiers overview, last updated September 30, 2026, lists the classification types available today [1]:

| Type | What it detects | Best for | Effort |
|---|---|---|---|
| Sensitive information types (SITs) | Patterns such as credit card, bank account or national ID numbers [2] | Structured data with a fixed format | Low (built-in) to medium (custom) |
| Named entities | "Person names, physical addresses, and medical terms and conditions" [2] | Adding context to SITs, health data | Low, cannot be edited |
| Exact data match (EDM) | Exact values from your own database [5] | Customer, patient or employee records | High setup, very few false positives |
| Document fingerprinting | Files created from a standard form [6] | Templates such as patent, HR or loan forms | Low per form |
| Trainable classifiers | Document types learned from examples [3] | Contracts, resumes, source code, financial statements | Medium to high |
| Credentials | Secrets such as keys and passwords (credential scanning SITs need E5) [2] | Source code, config files, chats | Low |
| OCR | Text in images and scanned documents [1] | Scanned IDs, photos of documents | Medium |

These classifiers are shared across Purview. A SIT can be used in DLP, sensitivity labels, retention labels, insider risk management, communication compliance, auto-labeling and Microsoft Priva [2]. That is why classification is its own unit: you tune it once and every solution benefits.

**Where to find it.** In the Microsoft Purview portal, open **Classifiers** under **Information Protection**, **Data Loss Prevention** or **DSPM** [1]. The new Classifiers experience is in preview as of December 2026 and runs next to the older pages; changes in one show up in the other [1]. Each classifier shows a **Classified items** count, which "shows how many items were found with that specific classification", and policy-dependency counts so you see which policies use it [1].

**Who can work with it.** The Classifiers page is open to Entra roles such as Compliance Administrator, Security Administrator and Compliance Data Administrator, and to Purview roles and role groups for Information Protection (Admin, Analyst, Investigator, Reader). Microsoft's advice: "always use the role with least privilege" [1].

## Sensitive information types: patterns with evidence

Microsoft defines SITs as "pattern-based classifiers. They detect sensitive information like social security, credit card, or bank account numbers to identify sensitive items" [2]. Each SIT pattern has four parts [2]:

| Part | Meaning |
|---|---|
| Primary element | "The main element that the sensitive information type is looking for", for example a regular expression with checksum, a keyword list, a dictionary or a function |
| Supporting element | "An element that acts as corroborative evidence", such as the keyword "SSN" near a nine-digit number |
| Confidence level | High, medium or low, depending on how much supporting evidence is found |
| Proximity | How many characters may lie between primary and supporting elements, for example 250 |

### Confidence levels in numbers

Confidence is the single most important tuning setting [2]:

| Level | Value | Returns | Trade-off |
|---|---|---|---|
| Low | 65 | Low, medium and high matches | "fewest false negatives but the most false positives" |
| Medium | 75 | Medium and high matches | average false positives and false negatives |
| High | 85 | High matches only | "fewest false positives but the most false negatives" |

Microsoft's rule of thumb pairs confidence with instance counts: "use high confidence level patterns with low counts, say five to 10, and low confidence patterns with higher counts, say 20 or more" [2]. In plain words: one credit card number with high confidence may be worth an alert; one low-confidence nine-digit number is noise until you see twenty of them in a file.

### Built-in, copied and custom

- **Built-in SITs** "can't be edited, but you can use them as templates by copying them" [2]. Copy a built-in SIT when you need a stricter keyword list for your country or industry.
- **Named entities** "can't be edited or copied". They come bundled (for example "All physical addresses") or unbundled for one country or class [2].
- **Custom SITs** are built in the portal, with EDM or with PowerShell [2].

Practical details from Microsoft's SIT page that save time [2]:

- To use the **Test** option for any SIT, the tenant needs at least one Exchange Online license.
- In keyword lists, prefer string match over word match.
- The same SIT can produce different results in Exchange, SharePoint and OneDrive, and endpoint DLP, so test in each workload.
- Endpoint DLP classifies files against all SITs in the tenant, "regardless of their utilization in any DLP policies". Badly tuned custom SITs therefore cost endpoint performance even if no policy uses them.

### Reducing false positives

Microsoft's deployment model for reducing false positives, updated April 3, 2026, gives concrete patterns [9]:

- **Tune instance counts to the data.** Keep the minimum count higher "when small or trivial occurrences of sensitive data don't require action", and use a lower count where a single occurrence matters.
- **Require context.** For customer and employee data, "consider requiring the presence of All Full Names" and limit rules to documents above a minimum match count. Copy and edit a SIT to add named entity requirements.
- **Use EDM for your own records.** It "minimizes false positives by only flagging data that matches exactly to entries in the uploaded reference data table".
- **Layer classifiers for important documents**, for example a trainable classifier plus a custom SIT for monetary amounts over $100K.

## Exact data match: classify by your own records

A generic SIT for "national ID number" finds anything that looks like one. Exact data match (EDM) finds only the numbers that are actually in your customer or employee database. Microsoft: EDM "enables you to create custom SITs that refer to exact values in a database of sensitive information. The database can be refreshed daily and can contain up to 100 million rows of data" [5].

How it works [5]:

1. You define a **schema**, an XML file that names the data store and maps field names one to one to the columns of your source table, including which fields are searchable.
2. You prepare the **sensitive information source table**, for example first name, last name, date of birth, customer number.
3. You hash the values "via a hash function that includes a randomly generated or self-supplied salt value. Only the hashed values are uploaded to the service, so your sensitive data is never in the open."
4. You define a **primary element**. It "must be discoverable through an existing SIT", so EDM first finds candidates with a normal pattern and then checks them against the hashes.
5. Optional **secondary elements**, such as last name or date of birth, must appear within a set proximity of the primary element.

EDM works in DLP (SharePoint, OneDrive, Teams chat, Exchange Online, devices), service-side and client-side auto-labeling, eDiscovery and insider risk management, among others [5].

**When EDM is worth the effort:** when generic patterns flood you with false positives, or when you must prove alerts concern real customer records. Name a data owner for the source table and refresh it often, because a stale table misses new customers.

## Document fingerprinting: classify by form

Many sensitive documents start from a standard form: a patent application, an HR onboarding form, a loan application. Document fingerprinting "takes a standard form that you provide and creates a sensitive information type (SIT) based on that form" [6]. Purview turns the word pattern into a hash; "the original document itself isn't stored; only the hash value is stored" [6].

Settings and limits as of December 2026 [6]:

- **Partial matching:** per confidence level, a percentage "between 30% - 90%" of the text must match.
- **Exact matching:** set high confidence to **Exact** to detect only files with exactly the same text.
- The template's extracted text must be between 256 and 204,800 characters.
- Fingerprints share a rule pack of 300 KB, so "you can create approximately 100 fingerprints per tenant".
- Not detected: password-protected files, image-only files, files larger than 4 MB, and documents that do not contain all the text from the original form.
- Works in DLP for Exchange, SharePoint, OneDrive, Teams and devices, and in auto-labeling for Exchange, SharePoint and OneDrive. On devices, Advanced classification scanning and protection must be on.

To create one: **Data Loss Prevention** or **Information Protection** > **Classifiers** > **Sensitive info types** > **Create Fingerprint based SIT**, upload the template and set the confidence levels [6].

## Trainable classifiers: classify by meaning

Contracts, resumes, board minutes and source code have no fixed number pattern. Trainable classifiers fill that gap. "A classifier learns how to identify a type of content by looking at hundreds of examples of the content you want to detect" [3].

**Pretrained classifiers.** Microsoft ships classifiers that are "Ready to use" without training and evaluate items in the languages listed on the definitions page [3]. Start here. Test the relevant ones against your own content before you build anything.

**Custom classifiers.** When pretrained ones do not fit, you train your own. The numbers as of December 2026 [4]:

| Item | Requirement |
|---|---|
| Positive samples | "at least 50 positive samples (up to 500)" |
| Negative samples | "at least 150 negative samples (up to 1,500)" |
| Samples processed | "up to the 2,000 most recently created samples" |
| Test set tip | at least 200 items with at least 50 positive and 150 negative examples |
| File types | "only text-based files are supported. You cannot use image files or image-only PDFs" |
| Seed location | separate SharePoint folders with only seed content, on a non-Teams, non-OneDrive site |
| Indexing | wait at least an hour after creating a new site and folder |
| Processing | "Within 24 hours or less" the classifier builds a prediction model |

The workflow: **Data loss prevention > Data classification > Classifiers > Trainable classifiers > Create trainable classifier**, add positive and negative sources, wait for processing, review each prediction as correct, incorrect or uncertain, then **Publish for use** [4]. By default only the creator can train the classifier and review its predictions [4].

Three limits shape your design [3][4]:

- "Support for custom classifiers is limited to English."
- "Classifiers only work with items that aren't encrypted."
- "Retraining published custom classifiers isn't supported." To improve a published classifier, you delete it and start over with larger sample sets. Get the samples right before you publish.

Communication compliance supports only the Microsoft-provided classifiers, not custom ones [3][4].

A smart way to collect seed samples comes from Microsoft's false positive guidance: find documents that a built-in classifier already identifies correctly, copy them to a repository and use them to train a custom one. Or use location-based labeling, for example everything in the contracts library, and train on those files once you have enough [9].

## See what you have: explorers, reports and on-demand scans

Classification is only useful if you can see the results.

**Data explorer** (still called content explorer in many places, including role names) "shows a current snapshot of the items that have a sensitivity label, a retention label or have been classified as a sensitive information type in your organization" across Exchange, SharePoint, OneDrive and Teams [7]. Key facts [7]:

- The **Data Explorer List viewer** role shows each item and its location. The **Content viewer** role lets you open item contents and is also "required to view name of items in list view". The two are not cumulative.
- Admin roles such as Compliance Administrator open the page, but do not by themselves grant viewing of items or their contents.
- "It can take up to seven days for counts to be updated in data content explorer, fourteen days for files that are in SharePoint."
- "Encrypted sensitivity labels are not surfaced on content explorer for SharePoint and OneDrive."

**Activity explorer** shows what happens to sensitive data. Microsoft lists "label activities, data loss prevention (DLP) logs, auto-labeling, Endpoint DLP and more" [10]. Use it to answer "who removed this label and when".

**Posture reports** provide pre-built reports on a rolling 30-day window, such as label distribution and adoption, auto-labeling coverage and the most triggered DLP rules. Find them under **Information Protection > Reports**, **Data Loss Prevention > Reports** or **DSPM > Reports** [10].

**On-demand classification** closes the biggest blind spot: old files. It "identifies and classifies sensitive content in historical data stored in SharePoint, OneDrive, and endpoints" and covers files "that aren't classified or modified for a long time" [8]. Details as of December 2026 [8]:

- Path: **Data loss prevention** or **Information Protection** > **Classifiers** > **On-demand classification** > **New scan**.
- A scan can process "up to 150,000 locations and 100 million files"; you can select up to 50 classifiers.
- By default it includes items created or modified in the past year and every classifier in your tenant. Narrow both.
- You get a cost estimate first. "This feature uses pay-as-you-go billing or per-user licensing for Microsoft Purview capabilities or both." Classification can start up to 30 days after estimation.
- Running a scan needs Compliance Administrator; viewing results needs a content explorer viewer role.

**Licensing note.** The content explorer and activity explorer interfaces need E5-level licensing (Microsoft 365 E5, E5 Compliance, E5 Information Protection and Governance or Office 365 E5). The service description adds that "the underlying data aggregation continues for E3/A3/G3 tenants" [10].

## Designing a model that replaces manual tagging

Manual tagging should not disappear. It should move to where only humans can decide. Use this decision matrix to assign every kind of sensitive content to a method:

| Content | Primary method | Backup | User role |
|---|---|---|---|
| Payment card, bank, ID numbers | Built-in SIT, high confidence, tuned counts | Named entities for context | None |
| Customer or employee records | EDM against the master table | SIT with "All Full Names" requirement | None |
| Standard forms (HR, patent, loan) | Document fingerprint | Trainable classifier | None |
| Contracts, board papers, M&A | Trainable classifier (pretrained or custom) | Location-based default label | Confirm recommendation |
| Strategy drafts, negotiations | No reliable pattern | Default label on the container | Decide manually |
| Secrets in code and config | Credential SITs (E5) | Custom regex | None |
| Scanned documents | OCR plus SITs | Fingerprint if the form is known | None |

The principle: **classification is a system behavior, not a user task**. Users confirm recommendations and handle the judgment cases. Everything with a pattern, a record or a form is the system's job. The first video adds the rollout order: design and tests, a limited pilot, default and mandatory labels in waves, then automatic classification in simulation with high-confidence rules. The details of label policies and auto-labeling are in [unit 3](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/) and [unit 15](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/).

### About the "real-time AI classification" architecture

The second video goes further. It proposes a fine-tuned large language model as a classification layer between data streams and Purview, a "guardian agent" that classifies content in near real time, and self-hosting for cost reasons. It also discusses model drift, prompt injection and a 90-day roadmap of audit, hybrid filters, targeted rollout and human review.

Read this as an architecture idea, not as a Purview feature. Purview's own classifiers and on-demand classification need no custom model [1][3][8], while a custom pipeline adds hosting, drift monitoring, security review and an audit trail you must own. Its lessons still apply: audit first, combine cheap pattern filters with smarter classifiers, start narrow and keep humans reviewing samples.

## Worked example: an insurer with 4,000 users

**Situation.** An insurer on Microsoft 365 E5 has a published label taxonomy, but a report shows 22 percent of files in claims and HR sites labeled, almost all as "General". Copilot is about to roll out to 600 users.

**Step 1: measure (weeks 1 to 2).** The security team opens data explorer and filters by the claims and HR sites. Built-in SITs show thousands of matches for national ID numbers, but a sample of 100 items shows that about half are policy numbers with the same format. They also run an on-demand classification estimate for the claims archive, limited to files modified in the last three years and to six classifiers instead of all [8].

**Step 2: replace patterns with records (weeks 3 to 6).** The CRM team exports policyholder IDs, names and dates of birth. The security team builds an EDM SIT: primary element policyholder ID, secondary elements last name and date of birth, refreshed daily [5]. The generic SIT stays in place but at high confidence with a minimum count of 10 for bulk detection [2].

**Step 3: forms and document types (weeks 5 to 8).** The claims form and the HR onboarding form become two document fingerprints with 60 percent partial matching [6]. For medical reports, which have no fixed form, the team collects 300 positive and 1,000 negative English samples and trains a custom classifier. German-language reports are handled by a location-based default label instead, because custom classifiers support English only [3][4].

**Step 4: connect to consequences (weeks 8 to 10).** The EDM SIT and the fingerprints drive a DLP policy in simulation and an auto-labeling policy in simulation for "Confidential - Claims". Results go to the claims data owner for review.

**Step 5: measure again (week 12).** Coverage on claims sites rises from 22 to 81 percent. The 100-item sample shows 94 correct classifications. The protection rate, items under an enforcing DLP rule or encrypting label, is still 35 percent because enforcement starts next quarter. The steering group sees the honest picture: classification works, protection is the next step.

All numbers are illustrative.

## Common mistakes

| Mistake | Effect | Better |
|---|---|---|
| Measuring only "labeled items" | Wrong defaults look like success | Track coverage, correctness and protection per location |
| Using every built-in SIT at low confidence | Alert floods, users ignore policy tips | Pick the SITs you need, start high confidence, tune counts |
| Building custom SITs nobody uses | Endpoint performance cost, because endpoint DLP evaluates all SITs [2] | Delete or disable unused custom SITs |
| Publishing a trainable classifier too early | Cannot be retrained; you start over [3] | Test with 200 or more items before publishing |
| Training on non-English content | Custom classifiers support English only [3] | Use fingerprints, EDM or location defaults for other languages |
| Forgetting old content | Classification only covers new or modified files | Run on-demand classification with a narrow scope [8] |

## Limits and licensing (as of December 2026)

- **Data explorer delays:** up to 7 days for counts, 14 days for SharePoint files [7].
- **EDM:** up to 100 million rows, refreshable daily [5].
- **Fingerprints:** about 100 per tenant, 4 MB file limit, 256 to 204,800 characters of template text [6].
- **Trainable classifiers:** 50 to 500 positive and 150 to 1,500 negative samples, text-based files only, English only for custom classifiers, no retraining after publishing [3][4].
- **On-demand classification:** up to 150,000 locations and 100 million files per scan, up to 50 classifiers, pay-as-you-go or per-user licensing [8].
- **Credential scanning SITs** need an E5 license [2].
- **Content and activity explorer interfaces** need E5-level licensing; E3 tenants still have the data aggregated [10].
- **Auto-labeling** with sensitivity labels needs Microsoft 365 E5, Purview Suite, E5 Information Protection and Governance or Office 365 E5; trainable classifiers in retention label policies are not included in Office 365 E5 [10].
- The new Classifiers page is in preview [1].

## FAQ

### What is data classification in Microsoft Purview?

The set of classifiers Purview uses to find sensitive content: sensitive information types, named entities, exact data match, trainable classifiers, credentials, document fingerprinting and OCR [1]. The results drive DLP, labels, retention, insider risk and more.

### What is the difference between a sensitive information type and a trainable classifier?

A SIT finds patterns, such as a credit card number with a checksum and supporting keywords [2]. A trainable classifier learns a document type, such as a contract, from examples [3]. Use SITs for data with a format and classifiers for content without one.

### How many samples do I need to train a custom classifier?

At least 50 positive samples (up to 500) and at least 150 negative samples (up to 1,500). Only text-based files work [4].

### Can I retrain a published trainable classifier?

No. "Retraining published custom classifiers isn't supported." Remove it and create a new one with larger sample sets [3].

### Is content explorer the same as data explorer?

Yes, the portal now shows it as **Explorers > Data explorer**, while role names and some pages still say content explorer. It shows items with sensitivity labels, retention labels or detected SITs [7].

### Why does data explorer not show my new files yet?

Counts can take up to seven days to update, and fourteen days for SharePoint files. Files with encrypting sensitivity labels in SharePoint and OneDrive are not shown [7].

### How do I classify files that already exist?

Use on-demand classification for SharePoint, OneDrive and endpoints. It estimates cost first and then classifies historical content [8].

### Should we stop asking users to label?

No, but limit what you ask. Let classifiers handle patterns, records and forms, and ask users only for judgment calls, ideally as a recommendation they confirm.

## Conclusion and next steps

Classification programs fail when they treat classification as a user task and measure only label counts. They work when each kind of sensitive content has the right classifier: SITs for patterns, EDM for your records, fingerprints for forms, trainable classifiers for document types and people only for judgment. Measure coverage, correctness and protection, and connect every classification to a consequence.

Start this month:

1. Pick your top five sensitive content types and assign each a method from the decision matrix.
2. Pull a 100-item sample from data explorer and record the error rate.
3. Raise confidence and instance counts on noisy SITs.
4. Plan one EDM SIT for your most important customer or employee table.
5. Run an on-demand classification estimate for one high-risk archive.

Next, continue with [unit 3 on sensitivity labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/), where these classifications get a label people actually use. Later units use the same classifiers in [DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/) and [automatic labeling](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/). Glossary entries on m365.fm: [data classification](https://www.m365.fm/entity/data-classification/), [sensitive information types](https://www.m365.fm/entity/sensitive-information-types/), [trainable classifiers](https://www.m365.fm/entity/trainable-classifiers/) and [exact data match](https://www.m365.fm/entity/exact-data-match/). The full course is on the [Data Security and Compliance Professional course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page where available.

1. Learn about Microsoft Purview classifiers (data classification overview; last updated September 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-classification-overview (S)
2. Learn about sensitive information types (last updated July 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/sit-sensitive-information-type-learn-about (S)
3. Learn about trainable classifiers (last updated June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/trainable-classifiers-learn-about (S)
4. Get started with trainable classifiers (no date shown in the fetched page). Microsoft Learn. https://learn.microsoft.com/en-us/purview/trainable-classifiers-get-started-with (S)
5. Learn about exact data match based sensitive information types (no date shown in the fetched page). Microsoft Learn. https://learn.microsoft.com/en-us/purview/sit-learn-about-exact-data-match-based-sits (S)
6. About document fingerprinting (last updated March 31, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/sit-document-fingerprinting (S)
7. Get started with data explorer (last updated January 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-classification-data-explorer (S)
8. Create and analyze an on-demand classification scan (last updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/on-demand-classification (S)
9. Reduce false positives by using SITs and advanced classifiers (deployment model; last updated April 3, 2026). Microsoft Learn. https://learn.microsoft.com/purview/deploymentmodels/depmod-reduce-false-positives (S)
10. Microsoft Purview service description (licensing guidance; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training module "Implement data classification of sensitive information", "Classification best practices in the Microsoft Purview Data Map", ITU Online "Best Practices for Data Classification and Labeling With Microsoft Purview".

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 2 "Data classification that works". Videos: 9O7NmUXBV6U "Why Most Data Classification Programs Fail (and How to Fix It)" (1:24:37; German transcript read in key parts: failure pattern, detection options, coverage/correctness/protection, four rollout phases; sponsor segment ignored) and 8XK3OWxDaxo "The Death of Manual Tagging: Real Time AI for Microsoft Purview" (17:31; English summary and German transcript read in parts).
- Flagged in the text: the 30 percent manual labeling adoption and 70 percent "invisible" figures from 8XK3OWxDaxo have no Microsoft source; the LLM "guardian agent" architecture is the presenter's concept, not a Purview feature. The 90/20 coverage/protection example and the 10 percent finance library are illustrative figures from 9O7NmUXBV6U.
- Boundaries: label taxonomy, encryption and label policies are unit 3; auto-labeling policy configuration is unit 15; DLP for Copilot is unit 5. This article only links to them.
- Our recommendation, not from a source: the three-number measurement table wording, the decision matrix, the sample size of 100 (from the video), the worked example (illustrative numbers).
- Volatile: Classifiers page preview, on-demand classification billing, explorer licensing, trainable classifier limits. Recheck quarterly.
- "Data explorer" naming: Microsoft's page uses both "data explorer" and "data content explorer"; role names still say Content Explorer in other pages [7][8]. Article says so.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the German transcript of 9O7NmUXBV6U, the English summary and German transcript of 8XK3OWxDaxo and 10 sources opened today (all Microsoft Learn). No pre-written source article existed.
- Internal links: course page (3x), units 1, 3, 5 and 15 (slugs from `artikel-slugs.txt`; written in parallel); entities data-classification, sensitive-information-types, trainable-classifiers, exact-data-match, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,551.
- No exam codes, no em dashes, no YouTube links.
- The WebFetch budget was shared and exhausted several times; Activity explorer details come from the service description [10], not from the dedicated activity explorer page.

### Round A: fact check 2026-12-04

- Activity explorer: reworded to the service description's exact list [10] (label activities, DLP logs, auto-labeling, Endpoint DLP); removed "label downgrades and external sharing" and "why", which [10] does not state. The dedicated activity explorer page could not be opened (shared WebFetch budget exhausted); open point for Round B.
- Rechecked today in [10] (WebFetch): explorer licensing includes Office 365 E5; "underlying data aggregation continues for E3/A3/G3 tenants"; posture reports (rolling 30-day window, three report paths); auto-labeling SKUs. All as stated.
- The 30 percent / 70 percent figures from the second video remain flagged as unsourced in the text; no Microsoft source found.
- Consistency with unit 1: same explorer licensing, data explorer delays (7/14 days) and classification types.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: the short answer names the classifier types and why programs fail before the first H2; no change needed. Keyword in H1, intro and SEO title; 8 FAQs; course page linked twice; previous (unit 1) and next (unit 3) links correct.
- Fixes: meta character counts corrected (48/150).
- Expert view: no wrong claims found. Note for editors: the trainable classifier click path follows [4] (older navigation), while the Classifiers page under Information Protection, DLP or DSPM is the new entry point [1]. The activity explorer page itself was still not opened (hourly WebFetch limit reached). Word count (`wc -w`, H1 to end of conclusion): 4,551.
