---
title: "Purview Auto-Labeling Policy: Step-by-Step Setup Guide"
summary: "How to set up a Purview auto-labeling policy: prerequisites, wizard steps, conditions, mandatory simulation and a staged rollout to SharePoint and Exchange."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [auto-labeling, sensitivity-labels, purview, trainable-classifiers, sensitive-information-types]
video: 8XK3OWxDaxo
video_title: "The Death of Manual Tagging   Real Time AI for Microsoft Purview"
video_date: 2026-10-20
keypoints:
  - "A Purview auto-labeling policy is service-side: it labels SharePoint and OneDrive files at rest and Exchange email in transit, independent of the Office app version."
  - "You create the policy in the Microsoft Purview portal under Solutions > Information Protection > Policies > Auto-labeling policies, and auditing must be turned on first."
  - "A service-side policy must run in simulation mode before it can label anything, and Microsoft Learn says a simulation can take 12 hours to complete."
  - "Microsoft Learn lists a maximum of 100 auto-labeling policies per tenant and up to 1,000 explicitly included or excluded SharePoint sites per policy."
  - "Policy conditions can use sensitive information types and trainable classifiers. For client-side auto-labeling in the label, EDM-only conditions turn the setting off: add at least one non-EDM type."
  - "By default, an auto-labeling policy does not replace a label a user applied manually, and it never replaces a manually applied label with higher priority."
faq:
  - q: "Do I need Microsoft 365 E5 for a Purview auto-labeling policy?"
    a: "Microsoft Learn says manual labeling entitlement in E3 or Business Premium does not include automatic labeling. Client-side auto-labeling is included in E5, E5 Compliance, E5 Information Protection and Governance and AIP Premium P2. For service-side policies, check the 'Client and service-side automatic sensitivity labeling' entry in the licensing feature matrix, because client-only entitlements do not cover it."
  - q: "Does an auto-labeling policy label files that already exist?"
    a: "Yes. Service-side policies label SharePoint and OneDrive files at rest, whether they were created before or after the policy. The policy keeps running until you delete it, so new and modified files are evaluated with the current settings. Files that are open or checked out cannot be labeled."
  - q: "Can an auto-labeling policy add headers, footers or watermarks?"
    a: "Only on email. The Microsoft Learn comparison table shows visual markings as supported for service-side policies on email only, so documents in SharePoint and OneDrive get the label and its protection but no visual marking from the policy."
  - q: "What happens if a file matches conditions for two different labels?"
    a: "Microsoft Learn says labels are evaluated by their position in the portal: the label positioned last has the highest priority and is selected. If several sublabels of the same parent match a policy, the sublabel with the highest order number wins. That is why label order matters: put your most restrictive label at the bottom of the list."
  - q: "Can I use auto-labeling to remove a label?"
    a: "Yes. When you create a policy you choose whether it applies or removes a label. In SharePoint and OneDrive, a policy configured to remove a label can also remove one a user applied manually, and removing a label that applies encryption also removes the encryption, so test removal policies in simulation with the same care as apply policies."
---

A Purview auto-labeling policy applies a sensitivity label to SharePoint and OneDrive files and to Exchange email automatically when content matches conditions you define. To set one up, turn on auditing, create the policy in the Microsoft Purview portal under Solutions > Information Protection > Policies > Auto-labeling policies, run it in simulation, review the matches, then turn it on in stages. It covers Word, Excel, PowerPoint and PDF files plus email.

## Why replace manual labeling with a policy?

Microsoft Purview offers three ways to assign a label: manually by the user, automatically from a condition, or as a default label. Mandatory labeling forces a choice, but not a correct one, and a default label is the same label for everything. Content that already sits in SharePoint before your label rollout gets no label at all. An unlabeled file gets no label-based protection, and DLP rules that check for a label do not match it.

My rule of thumb: keep manual labeling for judgment calls such as board papers, and let policies handle everything that can be described by patterns or examples.

## Is an auto-labeling policy the same as auto-labeling in a label?

No. Client-side auto-labeling is a setting on the label that acts in Office apps while users edit. This guide covers the service-side auto-labeling policy, which scans SharePoint, OneDrive and Exchange without user involvement. For the full side-by-side comparison, read my companion article on client-side vs service-side auto-labeling in Microsoft Purview. The differences that matter for setup:

| Feature | Auto-labeling policy (service-side) |
|---|---|
| Labels existing files at rest | Yes |
| Simulation mode | Yes |
| Restrict by location, exceptions | Yes |
| PDF files and Exchange attachments | Yes |
| Depends on Office app version | No |
| Replace lower-priority manual label | Yes, if configured |

Source: the comparison on Microsoft Learn's [apply a sensitivity label automatically](https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically) page.

## How do you create a Purview auto-labeling policy?

You create it in the Microsoft Purview portal under Solutions > Information Protection > Policies > Auto-labeling policies. Check the prerequisites first:

- Auditing for Microsoft 365 is turned on.
- Your licensing includes automatic labeling. E3 and Business Premium cover manual labeling only (see the FAQ).
- PDF labeling is turned on for the tenant if you want PDFs labeled.

Then run the wizard:

1. Select **+ Create auto-labeling policy** and choose whether the policy applies or removes a label.
2. Pick an information category or **Custom** > **Custom policy**, then name the policy.
3. Choose the label to apply and, if you use them, the admin units.
4. Choose locations: Exchange, SharePoint, OneDrive.
5. Build common or advanced rules with your conditions.
6. Set **Additional label settings**, for example whether a lower-priority manual label may be replaced.
7. Start the policy in simulation and review the summary.

Microsoft Learn lists the supported file types as PDF, .doc, .docx, .ppt, .pptx, .xls and .xlsx. Without tenant-level PDF labeling, PDFs are skipped. For Exchange, the policy labels the email, not the attachment.

## Which conditions should an auto-labeling policy use?

Use sensitive information types for structured data and trainable classifiers for documents that have no fixed pattern. They are the same types DLP uses, and you refine them with instance count and match accuracy. They work well for credit card or ID numbers.

[Trainable classifiers](https://www.m365.fm/entity/trainable-classifiers/) learn a content category from examples. Microsoft Learn recommends them for content that "can't be easily identified using either the manual or automated pattern-matching methods". Pretrained classifiers are ready to use. Custom classifiers are limited to English, and a published custom classifier cannot be retrained, so you remove it and start over with larger sample sets. Classifiers only work on items that aren't encrypted.

Exact data match (EDM) needs care in the client-side label setting: if a label uses only EDM sensitive information types, its auto-labeling setting is turned off automatically, so add at least one non-EDM type there.

My rule of thumb: start with sensitive information types for the cheap, obvious cases, and add a classifier only where patterns miss contracts, strategy papers or R&D documents.

## How do you run an auto-labeling policy in simulation mode?

Simulation is mandatory. A policy cannot label or remove labels until at least one simulation has run. Microsoft Learn says a simulation can take 12 hours, and an email goes to the recipient of activity alerts when it completes.

A simulation is capped at 20,000,000 matched files. Above that, the policy cannot be turned on, so narrow the scope. Viewing the contents of matched files requires the Data Classification Content Viewer role, which global admins do not have by default. Turning on the policy requires Compliance Administrator or Compliance Data Administrator.

The wizard can turn the policy on automatically if it is not edited for 7 days after simulation. Decide deliberately whether you want that.

## How do you roll out an auto-labeling policy safely?

Roll out by expanding scope in steps. Microsoft Learn suggests starting with a single SharePoint site and one library, then several sites, then another location such as OneDrive.

Keep the documented limits in mind:

- 100 auto-labeling policies per tenant.
- Up to 1,000 explicitly included or excluded SharePoint sites, or 100 OneDrive users or groups, per policy. The default **All** is exempt.
- An absolute maximum of 500,000 automatically labeled SharePoint and OneDrive files per tenant per day across all policies, which Microsoft says is a ceiling, not an expected rate.

Labels a user applied manually are not replaced by default, and a policy never replaces a manually applied label with higher priority. Service-side policies do not add headers, footers or watermarks to documents. If files stay unlabeled after rollout, work through my [auto-labeling troubleshooting checklist](https://www.m365.fm/community/u/mirko-p/blog/purview-auto-labeling-did-not-label-files-checklist/).

My recommendation for the order: finance, legal and R&D sites first, because a wrong or missing label costs the most there. Measure what simulation finds, then widen the scope.

## Auto-labeling policy or default library label?

A default library label covers new and edited files in one SharePoint library, while an auto-labeling policy evaluates content against conditions across many locations. The two complement each other. I explain the library option in [default sensitivity labels for SharePoint libraries](https://www.m365.fm/community/u/mirko-p/blog/default-sensitivity-labels-sharepoint-libraries-how-they-work/). For label basics, see [sensitivity labels in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/sensitivity-labels-in-microsoft-365-create-apply-troubleshoot/) and the [auto-labeling](https://www.m365.fm/entity/auto-labeling/) overview.

## Sources

- [Automatically apply a sensitivity label to Microsoft 365 data (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically)
- [Learn about sensitivity labels (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/sensitivity-labels)
- [Learn about trainable classifiers (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/trainable-classifiers-learn-about)
