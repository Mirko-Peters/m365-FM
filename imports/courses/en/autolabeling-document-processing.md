# SEO metadata

| Field | Value |
|---|---|
| Meta title | Purview Auto-Labeling Policies and Document Processing (54 characters) |
| Meta description | How Purview auto-labeling policies label files at rest, how simulation really works, the 2026 limits, and how document processing feeds labels at scale. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/` |
| Main keyword | Purview auto-labeling policy |
| Search intent | Practical and how-to: "How do I label existing files in SharePoint, OneDrive and Exchange automatically, how do I test it safely, and how does AI document processing help?" Audience: security, compliance and data protection practitioners who already have a label taxonomy |
| Secondary keywords | auto-labeling simulation mode, client-side vs service-side auto-labeling, auto-label files at rest SharePoint, auto-labeling limits 2026, apply default library label to existing files, remove sensitivity label automatically, on-demand classification, document understanding model sensitivity label, auto-apply retention label managed property, auto-labeling PowerShell adaptive scope |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,590 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Purview automatically apply sensitivity label auto-labeling policy SharePoint OneDrive Exchange" and "document understanding model apply sensitivity label SharePoint document processing". Page one is dominated by the Microsoft Learn article "Automatically apply a sensitivity label to Microsoft 365 data" (many language variants), two Learn training units on auto-labeling, the Learn page "Apply a sensitivity label to a model in Microsoft Syntex", the retention label auto-apply page and an older Tech Community "paint by numbers" post.

| Page | Strengths | Gaps |
|---|---|---|
| Learn, apply a sensitivity label automatically | complete and current (December 2026), limits, simulation, PowerShell | very long reference; no rollout order; no link to document processing as a label source beyond one tip |
| Learn training units | good first overview | older limits (25,000 or 100,000 files per day), no simulation caveats, no library-default policy |
| Learn, sensitivity label on a document processing model | short how-to | last updated 2025, no guidance on when to use it instead of a policy |
| Community and partner posts | screenshots | often outdated throughput numbers and portal paths |

**Gaps this article fills:** one decision map of all automatic labeling engines (client-side, service-side, library default for existing files, document processing models, auto-applied retention labels), the simulation caveats Microsoft added in 2026 (alerts still fire, one-policy view, classification versus enforcement), the current limits (500,000 files per day ceiling, 1,000 sites, adaptive scopes) and a worked rollout for one document type. Label taxonomy is covered in unit 3; classifiers in unit 2; the document processing services, prices and autofill setup in the [M365 Administration Professional article on SharePoint Premium document processing](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/). This article only links to them.

---

# Purview Auto-Labeling Policy: Label Files at Rest and Use Document Processing at Scale

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Purview auto-labeling policy applies a sensitivity label in the service, without the user, to files in SharePoint and OneDrive and to email in transit in Exchange when the content matches your conditions [1]. You must run it in simulation first, review the matches, then turn it on [1]. Because it runs server-side, it reaches files nobody opens again. Document processing adds a second engine: a custom or prebuilt model in a SharePoint library can apply a sensitivity or retention label to the documents it identifies [1][4][7].

> **Key takeaways**
> - Two methods exist: client-side labeling in Office apps (recommend or apply while the user works) and service-side auto-labeling policies (files at rest, email in transit). Most programs need both [1].
> - Simulation is mandatory before a policy can label, runs up to 12 hours and supports up to 20,000,000 matched files. It still triggers alert policies, and it shows only one policy at a time [1].
> - As of December 2026 the absolute maximum throughput is 500,000 auto-labeled SharePoint and OneDrive files per tenant per day, a ceiling, not a promised rate. Up to 100 policies and 1,000 explicitly selected sites per policy; use adaptive scopes for more [1].
> - A new policy type applies a library's default label to files that already sit in the library, for up to 10 sites per policy and one such policy per tenant [1].
> - Auto-labeling never replaces a manual label by default and never replaces a higher-priority label [1].
> - Simulation reads existing classification results. Changing a custom SIT does not reclassify old files; on-demand classification does, and it is billed separately [2][3].

> **About this unit:** This is unit 15 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [SharePoint agents and data leaks](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-agent-data-security/). This unit is about labeling at scale without asking users. The next unit explains [how Copilot inherits broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/).

## What the video covers and what changed

The unit video, "SharePoint Premium (Syntex): Document Processing, Governance, Copilot", describes content experiences as the brain, processing as the muscles and governance as the doorman. Its core warning is why this unit exists: models that classify hundreds of thousands of files help only when policies decide what happens next; without guardrails, automation speeds up wrong labels and bad permissions.

Three things in the video are out of date as of December 2026:

- **The name.** Microsoft now says the pay-as-you-go services previously offered under Syntex "are now referred to as document processing services" and that their features "remain unchanged" [8]. The Learn pages for these services, including the model label page, now use "document processing" in their titles [7][8].
- **The governance pillar.** Data access governance reports, site access reviews and restricted access control are SharePoint Advanced Management features, licensed separately from document processing. They belong to units 13 and 16 of this course.
- **The licensing chapter.** Document processing is pay-as-you-go, "without any license commitment or upfront purchasing" [8]. Treat the video's licensing notes as historical.

What still holds: start with one use case, not the whole tenant.

## The five automatic labeling engines

"Auto-labeling" is used for several different features. Mixing them up is the most common planning error. As of December 2026, Microsoft documents these engines:

| Engine | Where it runs | What triggers it | Label types | Typical use |
|---|---|---|---|---|
| Client-side auto-labeling (label setting) | Word, Excel, PowerPoint, Outlook | User edits a document or composes, replies or forwards an email | Sensitivity | Recommend or apply while the user works [1] |
| Auto-labeling policy | Service: SharePoint, OneDrive, Exchange | Files at rest, email sent or received | Sensitivity | Label existing files and all mail flow [1] |
| Library default label | SharePoint library | New or edited files; plus a special policy for existing files | Sensitivity | Label by location [1] |
| Document processing model | SharePoint library with a trained or prebuilt model | Files the model classifies | Sensitivity and retention | Label by document type, such as contracts [1][4][7] |
| Auto-apply retention label policy | Service | Sensitive info, keywords or managed properties, trainable classifiers, cloud attachments | Retention | Lifecycle by content [4] |

The last engine belongs to lifecycle management, covered in [unit 8 on data lifecycle management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/). It appears here because a document processing model or a metadata column can drive both label types from one classification.

### Client-side versus service-side

Microsoft compares the two sensitivity label methods in detail [1]. The rows that matter most for planning:

| Behavior | Client-side (label setting) | Service-side (policy) |
|---|---|---|
| Depends on app version | Yes | No |
| Restrict by location | No | Yes |
| Nested rule logic (AND, OR, NOT) and exceptions | No | Yes |
| PDF files | No | Yes |
| Images (with OCR) | No | Yes |
| Recommendations and policy tips | Yes | No |
| Simulation mode | No | Yes |
| Label incoming email | No | Yes |
| Replace a lower-priority manual label | No | Yes, configurable |
| Remove an existing label in SharePoint or OneDrive | No | Yes |

The trade-off: client-side labeling teaches users, because they see the recommendation and the sensitive text that triggered it in Word desktop [1]. Service-side labeling reaches the content users will never open again. A file that sat untouched in a project site since 2019 will never see a client-side recommendation.

## Pre-flight: nine checks before the first policy

Microsoft added a pre-flight checklist to the auto-labeling page because "missing any one of them typically causes the policy to run without labeling any files, with no error surfaced in the portal" [1]. In short:

1. **Auditing is on.** Simulation needs the audit log [1].
2. **Sensitivity labels are enabled for Office files in SharePoint and OneDrive.** Without this, nothing in those locations can be labeled [1][5].
3. **The region supports auto-labeling.** If the **Auto-labeling** page is missing in the Purview portal, a backend Azure dependency is not available in your region [1].
4. **The label is not a parent label.** A parent label with sublabels cannot be applied, and the policy will "run but nothing will be labeled" [1].
5. **The label scope fits.** Files need the **Files & other data assets** scope; emails need **Emails** [1].
6. **Encryption is policy-compatible.** For SharePoint or OneDrive, an encrypting label must use **Assign permissions now** with **User access to content expires** set to **Never** [1].
7. **Classification covers your SITs.** Changing a custom SIT doesn't refresh results for unchanged files [1][2].
8. **You can read simulation results.** The source view needs the **Data Classification Content Viewer** role; Global Administrators don't have it by default [1].
9. **You can turn the policy on.** Moving from **Ready to turn on** to **On** needs Compliance Administrator or Compliance Data Administrator; otherwise the button is greyed out [1].

Two more traps. PDF labeling must be switched on separately, with the **Protect PDFs with Auto-labeling** banner or `Set-SPOTenant -EnableSensitivityLabelforPDF $true`; otherwise PDFs are "skipped entirely" [1][5]. Signed PDFs can't be labeled [5]. And open or checked-out files can't be labeled when the policy runs [1].

## Building the auto-labeling policy: conditions and override rules

The path is **Microsoft Purview portal > Solutions > Information Protection > Policies > Auto-labeling policies > + Create auto-labeling policy** [1]. You choose whether the policy applies a label or removes one, pick a template or **Custom**, name the policy, assign admin units if you use them, choose locations, then build rules.

### Locations

- **Exchange:** keep **All** included and **None** excluded in most cases. If you choose specific users, email from outside the organization is exempt. Narrow the audience with rule conditions instead [1].
- **OneDrive:** specify users or groups [1].
- **SharePoint:** up to 1,000 explicitly selected sites in the portal. For more, or for dynamic targeting, attach a SharePoint adaptive scope with PowerShell. Microsoft's example uses the `SiteTemplate` property to include or exclude communication sites, group-connected sites, private channel sites or classic sites [1]. See the [adaptive scopes](https://www.m365.fm/entity/adaptive-scopes/) entry for the concept.

### Conditions

Common rules work across all chosen locations. Advanced rules allow per-location rules [1]. Available conditions include:

- **Content contains** [sensitive information types](https://www.m365.fm/entity/sensitive-information-types/) or [trainable classifiers](https://www.m365.fm/entity/trainable-classifiers/).
- **Content is shared** only inside or also outside the organization.
- **Attachment or file extension is**, **document name matches**, **document property is**, **size equals or is greater than**.
- For Exchange advanced rules: sender and recipient conditions, subject patterns, password-protected attachments and attachments that couldn't be scanned. For SharePoint and OneDrive advanced rules: **Document created by** [1].

**Document property is** is the bridge to document processing. It uses SharePoint managed properties, exact string matches only, no regex [1]. Microsoft documents a known limitation: when a mapped managed property such as `RefinableString11` contains an ampersand, the rule might not match, so "Billing & payment document" can stay unlabeled. Microsoft tells admins to "plan around this known limitation rather than relying on a future fix" [1]. Use values without `&`.

### Which label wins

| Existing label | Auto-labeling policy result |
|---|---|
| Manually applied, lower priority | Not replaced by default; configurable under **Additional label settings** [1] |
| Manually applied, higher priority | Never replaced [1] |
| Automatic or default label, lower priority | Replaced [1] |
| Automatic or default label, higher priority | Not replaced [1] |

The same rules apply when a policy meets a library default label: a content-based policy can replace a lower-priority library default, and the library default never replaces a manual or higher-priority label [1]. When several sublabels of the same parent match in a policy, the highest order number wins [1].

If you enable the override for lower-priority manual labels, know the interaction: when another active policy applies a label without that option, "the label won't be replaced", although the simulation of the first policy shows it as replaced [1]. The failure code **CannotOverrideCurrentLabel** means the existing label has equal or higher priority [1].

## Simulation: what it does and what it doesn't

You can't label or remove labels until a policy has run at least one simulation [1]. The workflow: create the policy, run simulation (up to 12 hours), review, refine, rerun, deploy. The completion email goes to the user configured for activity alerts [1]. The wizard also offers to turn the policy on automatically if it isn't edited for 7 days [1]. For a first policy, don't use that option; turn it on deliberately after review.

Microsoft now states plainly that simulation "is not a fully silent dry run" [1]:

- **Alerts still fire.** Alert policies on auto-labeling or SIT activity trigger during simulation. Scope or pause them for the simulation window, or your SOC gets a mass of alerts [1].
- **Duplicates start in simulation.** A duplicated policy lands in simulation regardless of the source policy's state [1].
- **One policy at a time.** When two policies touch the same file, the conflict is resolved only when all policies run, so enforcement can differ from any single simulation [1].
- **Email is not repeatable.** Exchange simulation evaluates mail sent and received during the run, so results change between runs [1].
- **The 20,000,000 cap.** If more files match, you can't turn the policy on. Narrow the scope and rerun. The cap applies only to simulation [1].
- **Export before you edit.** Microsoft tells you to export results you need for comparison before editing or rerunning [1].

### Classification, evaluation and enforcement are three different things

The most useful page Microsoft added in 2026 separates three stages [2]:

| Stage | What it proves |
|---|---|
| Classification | What a SIT or classifier detected when the file was processed |
| Policy evaluation and simulation | That the file matched this one policy, using available classification results |
| Enforcement | Whether a label was actually applied or removed |

So "changing a custom SIT definition doesn't by itself reclassify unchanged historical files", and restarting simulation doesn't either [2]. And "a simulation match doesn't prove that classification used the latest SIT definition or that enforcement will successfully label the file" [1].

When historical files need fresh results, use **on-demand classification** under **Information Protection > Classifiers > On-demand classification** [3]. It scans SharePoint, OneDrive and endpoints, covers files created or modified in the past year by default, takes up to 50 selected classifiers, and shows an estimate before you start. It uses pay-as-you-go billing, per-user licensing or both [3]. Two warnings from Microsoft: it is not a simulation, and updated results "can trigger actions from other active matching policies, including labeling, label removal" [2]. Check what else is active before you start a scan.

## Limits at scale (as of December 2026)

| Limit | Value | Source |
|---|---|---|
| Throughput ceiling, SharePoint and OneDrive | 500,000 auto-labeled files per tenant per day, all policies together; not a guaranteed rate | [1] |
| Policies per tenant | 100 | [1] |
| Explicit SharePoint sites per policy | 1,000 (or **All**, which is exempt) | [1] |
| Explicit OneDrive users or groups per policy | 100 | [1] |
| Matched files in one simulation | 20,000,000 | [1] |
| Simulation run time | up to 12 hours | [1] |
| Library-default policy for existing files | 1 per tenant, up to 10 sites | [1] |
| Progress data refresh | every 48 hours | [1] |

Auto-labeling doesn't change **Modified**, **Modified by** or the date [1]. For an encrypting label, the Rights Management owner becomes "the account that last modified the file" [1].

Enabling PDF support can increase the files labeled by existing policies [5], so don't switch it on the day you launch a large new policy.

### PowerShell for scale

Security & Compliance PowerShell scripts policies [1]:

```powershell
Connect-IPPSSession
New-AutoSensitivityLabelPolicy -Name "Claims - Confidential" `
  -SharePointLocation "https://contoso.sharepoint.com/sites/claims" `
  -ApplySensitivityLabel "Confidential" -Mode TestWithoutNotifications
New-AutoSensitivityLabelRule -Policy "Claims - Confidential" -Name "Claims SIT" `
  -ContentContainsSensitiveInformation @{"name"="<SIT GUID>"; "mincount"="2"} `
  -Workload SharePoint
```

To go beyond 1,000 sites, use `-SharePointAdaptiveScopes` (or `-SharePointAdaptiveScopesException`) with `New-AutoSensitivityLabelPolicy`. Microsoft notes this "doesn't increase the portal limit"; it replaces static site lists with adaptive scope membership [1]. To start or rerun a simulation from PowerShell, connect with `Connect-IPPSSession -EnableSearchOnlySession` [1].

## Labeling existing files with the library default

A library default label labels new and edited files only. Files that were already in the library stay unlabeled. Unit 3 explains the library default itself; the 2026 addition is a dedicated auto-labeling policy that "applies the default sensitivity label from each selected SharePoint document library to eligible existing files at rest" [1]. It doesn't inspect content. The label comes from the library setting.

How to use it [1]:

- Select specific sites, not **All**. Admin-unit scoping isn't supported.
- Each selected site needs at least one library with a default label. If the portal says "Default labels couldn't be verified", check your access to the library metadata; it doesn't mean there is no default.
- One policy of this type per tenant, up to 10 sites. For more sites, finish a batch, review, then edit the policy with the next 10 sites.
- Files that are open, checked out, locked or encrypted in an unsupported way might be skipped.

It closes the gap between "the HR library has a Confidential default" and "the old HR files are still unlabeled".

## Removing and downgrading labels automatically

An auto-labeling policy can also remove a label from SharePoint and OneDrive files, for example to strip an old encrypting label before a migration or a reclassification [1]. Microsoft's cautions:

- Removing a label that applies encryption also removes the encryption. The policy author doesn't need Export or Full Control rights [1].
- If another active policy applies a label to the same files, the apply wins over the remove [1].
- A simulation match doesn't guarantee removal; review **Label removal failures** after turning it on [1].

Scope a removal policy narrowly and export the before state first.

## Monitoring: did it actually label?

Policy-level results are under **Information Protection > Policies > Auto-labeling policies**, select the policy, then **View details**. The newer page has **Overview**, **Labeled items** and **Labeling failures** tabs, and **Label removed items** and **Label removal failures** for removal policies [1]. Progress data updates every 48 hours, so expect 0 for a while after you turn a policy on [1].

Use the right explorer for the right question:

| Question | Tool | Note |
|---|---|---|
| Was this email labeled automatically? | [Activity explorer](https://www.m365.fm/entity/activity-explorer/), activity **Sensitivity label applied**, field **How applied** | allow 60 to 90 minutes [1] |
| Which files carry the label now? | [Content explorer](https://www.m365.fm/entity/content-explorer/) | snapshot, doesn't name the policy, up to seven days delay [1] |
| How many files per day? | **Files labeled in the last 30 days** chart | SharePoint and OneDrive only, a trend, not remaining capacity [1] |
| Why wasn't a file labeled? | **Labeling failures** tab, then the troubleshooting guide | a file missing from failures "isn't proof of success" [1] |

## Document processing as a labeling engine

Auto-labeling policies are strong when content has a pattern, a record, a form or a meaning a classifier has learned. They are weak when the deciding fact is the business document type: "this is a supplier contract". That is where document processing helps, in two ways.

### 1. A model applies the label directly

In a SharePoint library, a trained document processing model can carry a sensitivity label. Microsoft lists this as a way to increase labeling reach: you can "apply a sensitivity label to a document understanding model, so that identified documents in a SharePoint document library are automatically labeled" [1]. The model route has its own rules [7]:

- It works for "all custom models and all prebuilt models".
- The label must be created and published in Purview. In the model, open **Model settings**, then **Compliance** > **Sensitivity label**, select the label and **Save**. For a library that already uses the model, select the library under **Libraries with this model** and **Sync**.
- A **Sensitivity label** column then shows the label for each file the model classifies.
- Models "honor the label order rules" and don't overwrite a label a user applied manually.
- Labels apply only to Word (.docx), PowerPoint (.pptx) and Excel (.xlsx) files. PDFs and scans need the auto-labeling policy route below.

Retention has a similar route: Microsoft lists "Apply a retention label to a Microsoft Syntex model" as a way to apply retention labels automatically with a label policy, next to default retention labels for SharePoint and Outlook rules [4].

### 2. Extracted metadata drives a policy

Models and autofill columns write values into library columns. When a column is mapped to a managed property, two Purview features can read it:

- An auto-labeling policy with **Document property is** applies a sensitivity label. Exact match only, and avoid `&` in the values [1].
- An auto-apply retention label policy with a KQL query applies a retention label. Use predefined managed properties such as `RefinableString00-99`, wait 24 hours after mapping a property, don't use aliases, and avoid spaces in RefinableString values because it "isn't a word-break property" [4]. Retention auto-apply can take up to seven days to show labels [4].

This is the most flexible pattern: the model or autofill decides what a document is, a column stores it, and Purview turns the column into protection and lifecycle. Autofill, prices and setup are explained in the [SharePoint Premium document processing article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/); this unit doesn't repeat them.

### Order matters

Document processing models skip encrypted content in several services; autofill, for example, doesn't process encrypted files (see the linked admin article). If an auto-labeling policy encrypts a library's files first, a model added later may not be able to read them. Run extraction and classification first, then let the label encrypt.

## Worked example: a supplier contract library

*Illustrative company and numbers.* A logistics group has 60,000 supplier contracts in 14 procurement sites, mostly PDFs and scans. About 30 percent carry no metadata. Legal wants contracts labeled **Confidential \ Contracts** and kept for 10 years after the end date.

**Week 1: prerequisites.** The compliance team confirms auditing, enables labels for Office files and PDF support, checks that **Confidential \ Contracts** is a sublabel published to procurement users with **Files & other data assets** scope, and assigns the Data Classification Content Viewer role to two reviewers [1][5].

**Weeks 2 to 4: document processing.** Procurement trains an unstructured model with a set of positive and negative example contracts and applies it to the main library. The model fills **Document type** and **Contract end date** columns. **Document type** is mapped to `RefinableString05`; the value list avoids ampersands [1][4].

**Weeks 4 to 6: simulation.** An auto-labeling policy for the 14 sites uses two rules: `RefinableString05` equals "SupplierContract" (**Document property is**), or the trainable classifier for agreements with high confidence. Simulation matches 52,000 files. Reviewers sample 200, find 9 false positives from price list templates, add a document name exception and rerun [1].

**Week 7: enforcement.** The policy is turned on. Daily volume is checked in the 30-day chart; the **Labeling failures** tab shows 1,100 checked-out files, which are released and picked up on the next run [1].

**Weeks 8 to 10: retention.** An auto-apply retention policy uses a KQL query on the same property and labels the contracts for 10 years [4]. Old scans without text go to on-demand classification after the OCR service has processed them [3].

Result: labels come from facts, not from 300 buyers remembering the taxonomy.

## Where to start

For the oversharing side, the Purview DSPM data risk assessment offers **Create an auto-labeling policy** on its **Protect** tab when it finds unlabeled sensitive files in a site [6]. That is a good way to pick the first sites: start where sensitive data, missing labels and broad access meet. [Unit 18 on data security for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/) covers DSPM itself.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Selecting a parent label | Policy runs, nothing is labeled [1] | Select the sublabel; publish parent and sublabel |
| PDF support not enabled | PDFs are skipped, no error [1] | Enable it, with capacity in mind [5] |
| Encrypting label with **Let users assign permissions** for SharePoint | Not supported for SharePoint or OneDrive policies [1] | **Assign permissions now**, no expiry |
| Expecting simulation to be silent | SOC gets alerts [1] | Scope alert policies for the window |
| Editing a SIT and rerunning simulation | Old results reused [2] | On-demand classification, then simulation |
| Trusting the simulation count | Enforcement differs [1][2] | Check **Labeled items** and **Labeling failures** |
| Ampersands in metadata values | **Document property is** misses files [1] | Values without `&` |
| Encrypting before extracting | Models and autofill can't read the files | Classify and extract first |
| Auto turn-on after 7 days left on | Policy goes live without review [1] | Turn on manually |

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| Client-side auto-labeling | Microsoft 365 E5, E5 Compliance, E5 Information Protection & Governance, AIP Premium P2 standalone | [1] |
| Service-side auto-labeling | Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5, Microsoft 365 E5 Information Protection and Governance, Microsoft Purview Suite, Defender + Purview Suite FLW. EMS E5 covers client-side only | [9] |
| Default label for a SharePoint library | Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5, E5 Information Protection and Governance, Purview Suite | [9] |
| E3 or Business Premium | Manual labeling only; auto-labeling needs an eligible add-on | [1] |
| Shared locations | Owners and members of a site need the license; visitors don't | [1] |
| Roles | Compliance Administrator or Compliance Data Administrator to turn policies on | [1] |
| On-demand classification | Pay-as-you-go or per-user licensing; Compliance Administrator to run scans | [3] |
| Document processing models | Pay-as-you-go, no license commitment | [8] |
| Regions | Not available where the Azure dependency is missing | [1] |

The licensing rows come from the Purview service description, last updated November 18, 2026 [9]. Check it again before you buy, because Purview licensing changes often.

## FAQ

### What is the difference between client-side and service-side auto-labeling?

Client-side labeling is a label setting that recommends or applies a label in Office apps while a user edits a document or writes an email. Service-side labeling is an auto-labeling policy that labels files at rest in SharePoint and OneDrive and email in transit, without the user, and supports simulation, PDFs and location scoping [1].

### Does an auto-labeling policy label existing files in SharePoint?

Yes. Supported Office files and PDFs "can be auto-labeled at rest before or after the auto-labeling policies are created", as long as they aren't open [1]. For legacy .doc, .ppt and .xls files skipped by older policies, edit and save the policy to trigger a new scan [1].

### How many files can auto-labeling label per day?

As of December 2026 the absolute maximum is 500,000 SharePoint and OneDrive files per tenant per day across all policies. Microsoft says this is a ceiling, not a guaranteed rate; actual throughput can be lower [1].

### Will auto-labeling overwrite a label a user applied?

Not by default. It never replaces a manual label unless you enable the override for lower-priority manual labels, and it never replaces a higher-priority label [1].

### Can document processing apply sensitivity labels?

Yes. A label can be applied to a custom or prebuilt model so the documents it identifies in a library are labeled automatically, for .docx, .pptx and .xlsx files [1][7]. Alternatively, let the model fill a column and use **Document property is** in an auto-labeling policy [1].

### Why does my simulation match files that should not match anymore?

Simulation uses available classification results. If you narrowed a custom SIT, unchanged files may still carry the old results. Run on-demand classification for those files, then simulate again [2][3].

## Conclusion and next steps

Auto-labeling turns a label taxonomy from a user task into a system behavior. Service-side policies label files at rest and mail in transit, the library-default policy reaches old files in labeled libraries, and document processing supplies business facts such as document type. The discipline never changes: check prerequisites, simulate, sample, enforce, then verify enforcement separately.

Next steps:

1. Run the nine pre-flight checks in your tenant this week and fix any gap.
2. Pick one sensitive library, run a simulation with one SIT group, and sample 100 matches.
3. Continue with unit 16, [Copilot and broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/), because labels only help Copilot when permissions are right. Revisit [unit 2 on classification](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-classification/) and [unit 3 on sensitivity labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/) for the building blocks, and finish the [Data Security and Compliance Professional course](https://www.m365.fm/learn/course/data-security-compliance-professional/) with the final test.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026 in this session. (S) = opened today. Microsoft Purview pages on Microsoft Learn are not published as public source files, and the shared WebFetch budget ran out early in the session. Sources [1] to [6] were therefore first read from the third-party mirror github.com/merill/purview-docs-mirror, which stores the Learn pages as Markdown (CC BY 4.0, crawled four times a day); dates are the `ms.date` in the mirrored file. [7] to [9] were opened directly on Microsoft Learn with WebFetch. In the Round A fact check, [1] and [6] were also reopened on Microsoft Learn.

1. Automatically apply a sensitivity label to Microsoft 365 data (ms.date December 1, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/apply-sensitivity-label-automatically.md). Published page: https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically (S)
2. Microsoft Purview auto-labeling concepts: classification and simulation (ms.date October 14, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/auto-label-classification-simulation.md). Published page: https://learn.microsoft.com/en-us/purview/auto-label-classification-simulation (S)
3. On-demand classification (ms.date October 14, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/on-demand-classification.md). Published page: https://learn.microsoft.com/en-us/purview/on-demand-classification (S)
4. Automatically apply a retention label to Microsoft 365 items (ms.date February 26, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/apply-retention-labels-automatically.md). Published page: https://learn.microsoft.com/en-us/purview/apply-retention-labels-automatically (S)
5. Enable sensitivity labels for files in SharePoint and OneDrive (ms.date December 1, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/sensitivity-labels-sharepoint-onedrive-files.md). Published page: https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-onedrive-files (S)
6. Prevent oversharing with data risk assessments from Data Security Posture Management (last updated May 1, 2026; mirror updatedAt June 25, 2026). Microsoft Learn, read from the purview-docs-mirror (Purview/data-security-posture-management-oversharing.md). Published page: https://learn.microsoft.com/en-us/purview/data-security-posture-management-oversharing (S)
7. Apply a sensitivity label to a document processing model (last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/apply-a-sensitivity-label-to-a-model (S)
8. Overview of document processing for Microsoft 365 (last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/syntex-overview (S)
9. Microsoft Purview service description, sensitivity labeling licensing (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Learn training units "Apply sensitivity labels automatically" and "Implement auto-labeling policies", Tech Community "Microsoft Purview paint by numbers series part 2f".

# Editorial notes

- Written without a pre-written source article, from Microsoft Learn research, the English video summary in data/video_seo (E28PF-duA2M) and the German transcript (governance chapter).
- Video check: "SharePoint Premium (Syntex): Document Processing, Governance, Copilot" uses the old product name and an outdated licensing chapter; its governance pillar (DAG reports, site access reviews, restricted access control) is SharePoint Advanced Management and is left to units 13 and 16. The same video is used in the M365 Administration Professional unit on SharePoint Premium; this article does not repeat the service list, prices or autofill setup and links there instead.
- Updates unit 3 and unit 11: both say library default labels don't reach files at rest. That is still true for the library setting itself, but since 2026 a dedicated auto-labeling policy applies the library default to existing files (1 policy, 10 sites) [1]. Consider adding a one-line pointer in those articles.
- Licensing in the older unit 2 article lists Office 365 E5 and E5 IP&G for auto-labeling; [9] confirms and adds Purview Suite and Defender + Purview Suite FLW; EMS E5 is client-side only.
- Our recommendations, not Microsoft statements: the five-engine table framing, the "classify and extract before encrypting" order (based on autofill skipping encrypted files, documented in the linked admin article), the worked example (illustrative company).
- Volatile, recheck: throughput ceiling (500,000 per day), library-default policy limits (1 policy, 10 sites), licensing rows [9], on-demand classification billing [3].
- [7] and [8] now point to the canonical documentprocessing URLs (the old /syntex/ paths resolve there); [7] is titled "Apply a sensitivity label to a document processing model". Both were last updated August 2025, so the model label steps may change.

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1] to [9]. [1] to [6] via the purview-docs-mirror (labelled fallback, WebFetch hourly limit), [7] to [9] via WebFetch.
- Word count (`wc -w`, H1 to end of conclusion): 4,583.
- Internal links: course page (2x), unit 14 (previous), unit 16 (next, 2x), units 2, 3, 8, 18; M365 Administration Professional SharePoint Premium article (2x); entities adaptive-scopes, sensitive-information-types, trainable-classifiers, activity-explorer, content-explorer, mirko-peters.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Reopened on Microsoft Learn: [1] (all limits, simulation caveats, library-default policy 1 per tenant and 10 sites, roles, ampersand limitation, adaptive scope quote, document understanding model tip, client-side licensing), [6], [7], [8], [9]. All confirmed.
- Service-side licensing row now cites [9] only: [1] lists client-side SKUs and refers to the feature matrix for service-side.
- [7] retitled and [7] and [8] switched to the canonical documentprocessing URLs; video note no longer claims the SharePoint Premium name is gone from Learn, only that the service pages use "document processing".
- [6] title aligned with the page and with units 13, 14 and 16.
- Open: [2] to [5] still read from the purview-docs-mirror only.
- Word count: 4,590.

### Round B: critic/SEO/expert 2026-12-04

- Search intent, short answer, FAQ (6), course page (2x), prev/next links checked: OK.
- Simulation run time worded as "up to 12 hours" in the takeaways (matches the limits table); keyword added to the policy-building H2; one filler phrase cut to stay at the cap.
- Meta description character count corrected (152).
- Word count: 4,590.
