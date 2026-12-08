# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Governance for Copilot: Fix Sprawl Before AI (55 characters) |
| Meta description | Why Copilot mirrors SharePoint sprawl, and how ownership, IA, container and library labels, retention and a review ritual make its answers trustworthy. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-governance-for-ai/` |
| Main keyword | SharePoint governance for Copilot |
| Search intent | Informational and practical: "What do I have to govern in SharePoint before Microsoft 365 Copilot gives reliable, safe answers, and in which order?" Audience: security, compliance and data protection practitioners who own or advise on a Copilot rollout |
| Secondary keywords | SharePoint governance for AI, SharePoint sprawl Copilot, information architecture for Copilot, container sensitivity labels, default library sensitivity label, Microsoft 365 group expiration policy, ownerless sites, content management assessment, Copilot citation accuracy, ROT content Copilot |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,595 |

# Competitive analysis

Checked on December 4, 2026 with a web search for "SharePoint governance for Copilot". Page one is dominated by Microsoft: the Learn page "Get ready for Microsoft Copilot and agents with SharePoint Advanced Management" (several language copies), Learn training modules on governing SharePoint and OneDrive for Copilot, Tech Community posts on SharePoint Advanced Management (SAM) and oversharing, and a Microsoft 365 Community Conference deck on securing and governing Copilot.

| Page type | Strengths | Gaps |
|---|---|---|
| Learn, SAM readiness page | official five-step order: assessment, lifecycle, oversharing, admin agent, backup | tool-centric; nothing on information architecture, file labels or how to prove that answers improved |
| Learn training modules | structured, admin-center paths | mostly SAM and oversharing controls; little on content quality |
| Tech Community and partner posts | announcements, screenshots | feature news, quickly outdated (Restricted SharePoint Search is retiring), no measurable outcome |

**Gaps this article fills:** one governance model that covers the five causes of bad Copilot answers (permission drift, ownerless containers, redundant and outdated content, stray sites, ungrounded answers), with the Purview angle on container labels versus file labels and how Copilot honors encryption, the exact behavior of the Microsoft 365 group expiration policy, a repeatable review ritual and a method to measure answer quality before and after. SAM features (site ownership policy, inactive site policy, Restricted Access Control, Restricted Content Discovery) are covered in depth in the [M365 Administration Professional article on SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/), so this article only places them in the model. Oversharing reports and fixes are unit 13 of this course.

---

# SharePoint Governance for Copilot: Why AI Cannot Fix Sprawl, and What Does

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** SharePoint governance for Copilot means fixing what Copilot reads before you expect good answers. Microsoft states that Copilot and agents "retrieve data from Microsoft Graph and respect existing permissions, sharing settings, and policies" [1]. So Copilot inherits your permission drift, your ownerless sites and your outdated drafts. The fix is a governance model with five parts: ownership and lifecycle, a lean information architecture, sensitivity labels at container and file level, retention as a clock, and a recurring review that measures whether answers got better.

> **Key takeaways**
> - Copilot does not clean up content. It reflects the structure, permissions and labels you already have [1].
> - Microsoft's own order for Copilot readiness is: content management assessment, site lifecycle and archiving, oversharing controls, the SharePoint Admin Agent, and backup [1].
> - Container labels on sites and teams control access settings, but files inside "do not inherit the labels" [3]. A default library label closes part of that gap for new and edited files only [4].
> - Copilot can only display text from encrypted content when the user has the EXTRACT (Copy) usage right [5].
> - The Microsoft 365 group expiration policy deletes groups that are not renewed. Pair it with a retention policy, or expired content is gone after 30 days [6].
> - Measure the result. Run the same set of prompts before and after a cleanup and track citation accuracy, answer variance and access mismatches.

> **About this unit:** This is unit 11 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/). This unit is about the content Copilot reads. The next unit looks at [Teams channel types and auditing access](https://www.m365.fm/learn/course/data-security-compliance-professional/teams-channel-types-data-access/).

## Why Copilot mirrors your SharePoint tenant

Microsoft's readiness page is plain: Copilot and agents "retrieve data from Microsoft Graph and respect existing permissions, sharing settings, and policies" [1]. Two consequences follow.

First, Copilot does not fix permissions. A finance folder shared with "everyone except external users" in 2021 is still a valid decision for Copilot today. Second, Copilot does not judge content quality. If seven versions of a pricing sheet exist, it may cite an old one with full confidence.

The first unit video, "Fix SharePoint Sprawl Before Copilot: Governance and Labels", calls this the mirror problem: Copilot "only mirrors your SharePoint mess." Its error-rate numbers are presenter illustrations, not Microsoft data, so do not quote them in a business case.

Microsoft agrees: "Microsoft Copilot and agents work best for your organization when your content is up to date and well governed" [1]. Governance keeps three things true over time: the right people can open the content, the authoritative version is easy to identify, and sensitive content carries a label that controls what Copilot may do with it.

## The five causes of bad Copilot answers

The video names five causes. The table maps each one to the control that fixes it and to the owner who should run it.

| Cause | What users see in Copilot | Root problem | Main control | Owner |
|---|---|---|---|---|
| Permission drift | Answers that quote files the user should not see | Broken inheritance, old sharing links, nested groups, guests who never left | Permission reports and site access reviews (unit 13), container labels | Site owners, with security |
| Orphaned teams and sites | Stale answers from projects that ended | Nobody owns the container, so nobody cleans it | Two-owner rule, site ownership policy, group expiration | IT governance |
| Redundant, outdated, trivial content (ROT) | Wrong version cited, conflicting answers | No lifecycle, no "final" marker | Retention policies, metadata, archiving | Records and content owners |
| Stray sites | Answers from test sites and copies | Uncontrolled site creation, subsites, duplicates | Creation rules, templates, hubs, inactive site policy | IT governance |
| Ungrounded answers | Plausible text without a solid source | Missing or ambiguous source content | Lean IA, authoritative pages, measurement | Business owners |

Only one cause is about security in the narrow sense. But a confident, wrong answer about a retention period or a contract clause is a compliance risk too.

## Part 1: ownership and lifecycle

Every container needs an accountable owner, and every container needs an end. Without both, sprawl grows by default.

### The two-owner rule

The video recommends two owners per team and an owner confirmation every 180 days. Two owners is a widely used rule because a single owner is a single point of failure: when that person leaves, the site becomes ownerless and nobody answers review requests.

In SharePoint Advanced Management, the **site ownership policy** enforces this at scale. Microsoft describes it as a policy that supports "effective site management" and reduces "the risk of ownerless sites", where you "can set minimum owner or administrator counts and automate notifications when sites don't meet the criteria" [1]. The policy details, simulation mode and enforcement actions are in the [SharePoint Advanced Management article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/).

### Microsoft 365 group expiration

For team-connected sites, the Microsoft 365 group expiration policy in Microsoft Entra is the oldest lifecycle tool. Its behavior is often misunderstood, so here are the facts from Microsoft's documentation [6]:

- "Groups with user activities are automatically renewed as the expiration nears." Activity in Outlook, SharePoint, Teams or Viva Engage counts.
- Owners of groups that are not auto-renewed get notifications 30 days, 15 days and 1 day before expiration.
- "Any group that isn't renewed is deleted." Deletion happens one day after the expiration date.
- A deleted group can be restored within 30 days. That window "isn't customizable."
- After those 30 days, "the group's data from apps like Planner, Sites, or Teams is permanently deleted."
- The group lifetime must be 30 days or more. You can apply it to all groups, selected groups or none.
- Only one expiration policy exists per organization. Groups older than the interval get 35 days when you first turn it on.
- You must possess Microsoft Entra ID P1 or P2 licenses for the members of all groups in scope.

Configure it in the Microsoft Entra admin center under **Groups > All groups > Expiration** as at least a Groups Administrator [6].

**The security catch:** activity-based renewal means an active but badly governed team never expires. Expiration removes dead containers. It does not fix live ones. Microsoft notes that with a retention policy for Microsoft 365 groups, mail and files of an expired group "are retained in the retention container" for the policy period and can be recovered through eDiscovery [6]. Without one, they are gone. Set up the retention baseline from [unit 8 on data lifecycle management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/) before you enable expiration.

### Inactive sites and archiving

Not every site is group-connected. SAM's inactive site policy "automatically detect[s] inactive sites and notif[ies] site owners by email" [1]. Microsoft also recommends to "use Microsoft 365 Archive to retain inactive content, such as ownerless or inactive sites", which "improves Copilot optimization" [1]. Archived content leaves the active search index, so Copilot stops citing it, while it stays retained for compliance.

### Birth rules for new containers

The video's birth rules are cheap:

- Two named owners, both real people.
- A required purpose field (project, department, community) that maps to a lifecycle rule.
- A template, not a blank site.
- No subsites.
- A visible directory of sites with their owners.

Microsoft supports the "no subsites" rule directly: "In the modern SharePoint experience, subsites aren't recommended" [2].

## Part 2: a lean information architecture

Information architecture (IA) decides whether the right document is easy to find, for people and for Copilot. Microsoft lists six elements: global navigation, hub structure, local site and page navigation, metadata architecture, search experiences and personalized content [2]. For Copilot, three matter most.

### Flat sites and hubs

Microsoft's rule is to "create one site for each discrete topic, task, or unit of work" [2]. Related sites are grouped with hubs. "Each site can belong to only one hub at a time" [2]. Hub navigation "is defined by the hub owner and is shared by all the associated sites" [2].

The video calls this hub-and-spoke: one hub per function, spoke sites per team or project. For security, flat sites mean one site, one permission boundary, one owner. Subsites with broken inheritance are where permission drift hides. Treat a hub as a navigation structure and check your hub settings before you assume anything about shared permissions; the IA page does not describe permission behavior [2].

### Folders versus metadata

Microsoft warns that "folder structures with more than one or two levels of nesting create a significant discoverability burden for users and should be avoided" [2]. Instead, "consider adding topic-specific libraries and add site columns to organize your content" [2]. Columns and content types are "the two most important metadata elements" [2], and Microsoft notes that metadata "impacts search and browsing structure as well as compliance and retention policies" [2].

For Copilot, lean metadata pays off twice. A column such as **Status** (Draft, Final, Superseded) or **Valid until** lets authors mark the authoritative version. And metadata can drive retention labels and auto-labeling later (unit 15 covers [automatic labeling and document processing](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/)).

Keep it lean. The video suggests two required fields per library, such as purpose and type. Ten required columns produce junk values.

### Authoritative pages

Copilot answers better when one page clearly owns a topic. Publish one page per policy or procedure on the hub, name its owner, and link to it instead of copying it. Every copy is a second answer.

## Part 3: sensitivity labels at two levels

They work at two levels, and confusing them is the most common design mistake.

### Container labels versus file labels

| | Container label (team, group, site) | File label (item) |
|---|---|---|
| Applies to | Microsoft 365 groups, teams, SharePoint sites | Documents and emails |
| Controls | Privacy, external user access, external sharing from SharePoint sites, access from unmanaged devices, authentication contexts, discovery of private teams, shared channel invitations, default sharing link, default label for channel meetings [3] | Encryption, content marking, conditions for DLP |
| Inherited by files? | No. Items "do not inherit the labels and therefore don't apply any item-level label settings, such as content markings and encryption" [3] | Per file |
| Setup | Enable label support for groups in Microsoft Entra (needs at least one active Entra ID P1 license), then run `Execute-AzureAdLabelSync` in Security & Compliance PowerShell [3][7] | Enable sensitivity labels for Office files in SharePoint and OneDrive [4] |

Label synchronization to Entra can take "up to 24 hours" before the label is available [7].

The practical pattern: the container label sets the guardrails of the room (who can enter, from which devices, whether guests are allowed). The file label protects the document wherever it travels. Sensitive sites need both.

### Default library labels

To label files by location, a site admin can set a default sensitivity label on a document library. Then "any new files uploaded to that library, or existing files edited in the library will have that label applied if they don't already have a sensitivity label, or they have a sensitivity label but with lower priority" [4].

Know the limits before you promise coverage [4]:

- It "doesn't apply to existing files at rest in SharePoint." Old files stay unlabeled until someone edits them. Since 2026, a dedicated policy type applies the library default to existing files, one policy per tenant with up to 10 sites [8]; see [unit 15](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/).
- It does not override a manually applied label, a higher-priority auto-applied label or a higher-priority policy default.
- It needs "an eligible premium subscription". Microsoft adds that "manual labeling entitlement alone doesn't establish entitlement to this feature." As of December 2026, that means Microsoft 365 E5, Office 365 E5, E5 Information Protection and Governance or Purview Suite, or their A5 and G5 variants [9].
- Prerequisite: `(Get-SPOTenant).EnableAIPIntegration` must return **True**. For PDFs, `EnableSensitivityLabelforPDF` must be **True** as well.
- If the library uses SharePoint IRM, you cannot select a default label.

### How Copilot treats labels

This is the part that turns labels from a sticker into a control. Microsoft's Purview considerations for Copilot state [5]:

- The usage right that decides whether Copilot can show text from encrypted content is **EXTRACT** (shown as **Copy**). "Copilot and agents honor the EXTRACT usage right for a user, however it was applied to the content."
- If a user has VIEW but not EXTRACT, "Copilot won't summarize this content but can reference it with a link."
- When Copilot creates new content from labeled items, the new item inherits the label. "Unlike other automatic labeling scenarios, an inherited label when you create new content will replace a lower priority label that was manually applied."
- Inheritance is not supported when encryption uses user-defined permissions or was applied independently from the label. In that case the user cannot send the data to the new item.
- Container labels are not inherited by items, and "content from SharePoint site pages and lists won't display the sensitivity label of their container label."
- A Purview DLP policy can additionally stop Copilot from summarizing labeled files and emails, encrypted or not. That control is the topic of [unit 5 on DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/).

The governance lesson: a site labeled **Confidential** does not stop Copilot from summarizing an unlabeled file inside it for anyone who can open that file. Only file labels with encryption or DLP for labeled files stop that; SAM's Restricted Content Discovery can keep a whole site out of Copilot results. Label design itself is covered in [unit 3 on sensitivity labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/).

## Part 4: retention as the clock

ROT is the quiet cause of wrong answers. A retention policy that deletes drafts after a set time removes old versions that Copilot would otherwise cite. The video proposes defaults by content type, not by feeling:

| Content | Example rule from the video | Where it applies |
|---|---|---|
| Working drafts | Delete after 30 days unless promoted | Draft or working libraries |
| Reference material | Review after 180 days unless renewed | Team libraries |
| Records | Seven years, or what the regulation demands | Managed record libraries |

These are examples, not Microsoft defaults, and they need legal approval before use. The mechanics of retention policies and labels, and why "delete" does not mean immediately gone, are in [unit 8](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/). Records and disposition review are [unit 9](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-records-management/).

A draft rule only helps if users can promote final documents easily, for example with a Status column or a move to a published library. Otherwise the clock deletes the one good copy.

## Part 5: the review ritual

Controls drift unless someone checks them on a schedule. The video proposes a five-part ritual. Here it is with the tools that support each step.

| Step | What happens | Tool support |
|---|---|---|
| 1. Create | Two owners, purpose, template, label at creation | Provisioning process, container labels [3] |
| 2. Test | After 180 days, owners confirm: still needed? Then they confirm label, guests, connectors and purpose | Site ownership policy, group expiration notifications [1][6] |
| 3. Archive | Inactive or finished sites go to archive, leaving the search index | Inactive site policy, Microsoft 365 Archive [1] |
| 4. Dispose | Content past its retention period is deleted or reviewed | Retention policies, disposition review |
| 5. Measure | Rerun the assessment and the prompt set, compare with last time | Content management assessment [1], prompt test below |

Microsoft's recommended cadence for the content management assessment is clear: "Rerun the assessment every 30 days to track your progress and address any new issues" [1]. The assessment helps to "identify potentially overshared content" and to "find issues or risks (such as inactive or ownerless sites)" [1]. Its risk signals include "sensitive content with weak protection" and "unlabeled or public sites" [1].

For the attestation step, the video's rule is that owners who do not confirm lose their keys: the site goes read-only or to archive after a grace period.

## Measuring whether Copilot got better

The video proposes three metrics.

1. **Citation accuracy:** the share of Copilot citations that point to the current, authoritative source.
2. **Answer variance:** how much the answer changes when you run the same prompt several times.
3. **Access mismatch:** how often a citation points to content the tester should not be able to open, or a test user gets an answer that depends on access they should not have.

### How to run the prompt test

1. Pick one business area, for example HR policies or sales pricing.
2. Write 15 to 20 prompts that real users ask. Include tricky ones: "What is the current travel allowance?" or "Which price list is valid for 2027?"
3. For each prompt, record the correct source document and its URL. This is your answer key.
4. Run each prompt three times with two test accounts: one with normal access, one with minimal access.
5. Score each run: correct citation (yes or no), answer consistent with the other runs (yes or no), any citation the account should not see (yes or no).
6. Fix the area (owners, archive, metadata, labels).
7. Rerun the same set after 30 days and compare.

Store the scores in a list so the trend stays visible.

## Lists, apps and agents that feed on SharePoint

The second unit video, "SharePoint Governance for AI: Fix Microsoft 365 Failures", widens the view to SharePoint lists and the Power Platform solutions built on them. Its lesson: AI and automation amplify the schema and ownership problems your lists already have. The points that matter for data security:

- **Schema discipline.** Sites, lists, content types, columns and indexes are created from versioned templates or scripts, never by hand in production. The app never creates schema.
- **Permissions at site level, not item level.** The video calls item-level permissions "a bottomless pit." If rows need protection, split them into a separate list or site.
- **A named data owner per list.** Not IT. When the owner leaves, the owner is notified and the app is reassigned. No orphans with business-critical data and a dead mailbox.
- **Human review for AI extraction.** AI Builder or document processing results go through a review step before they become records.
- **Agents with boundaries.** Copilot Studio agents get a narrow scope and only the knowledge sources they need.

The Power Platform side (DLP policies, environment strategy) is in [unit 4 on DLP for Fabric and Power Platform](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/). How SharePoint agents can leak data, and how to scope them, is [unit 14](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-agent-data-security/).

## Worked example: a 2,000-user professional services firm

**Starting point.** A consulting firm with 2,000 users plans to extend Copilot from 100 pilot users to all consultants. The pilot feedback is mixed: Copilot often cites old proposal templates and once summarized a salary benchmark from an HR project site that a consultant could open through an old "people in your organization" link.

**Assessment (weeks 1 to 2).**
- The content management assessment shows 3,400 sites, of which 900 have one owner or none, and 1,200 had no activity in a year [1].
- Proposal templates exist in 40 copies across project sites.
- Only 5 percent of files carry a sensitivity label.

**Actions (weeks 3 to 10).**

1. **Retention first.** The records team confirms a retention policy for all SharePoint sites and Microsoft 365 groups, so no expiration or archive step destroys content that must be kept.
2. **Ownership.** The site ownership policy runs in simulation, then notifies owners. Sites with no owner response after the grace period go to archive.
3. **Expiration.** The group expiration policy is set to 365 days for selected project groups, with an ownerless notification address in the governance team [6].
4. **IA.** A "Proposals" hub gets one authoritative template library with a Status column. Old template copies are deleted or marked Superseded.
5. **Labels.** HR and Finance sites get a container label that blocks guests and unmanaged devices [3]. Their libraries get a default label of Confidential with encryption [4]. An auto-labeling policy for salary data covers files at rest (unit 15). Old "people in your organization" links on HR sites are removed (unit 13).
6. **Measurement.** The governance team runs 20 prompts about proposals and HR policies with two test accounts, before and after.

**Result after one cycle.** Citation accuracy for proposal questions rises because only one template library remains. The salary benchmark no longer appears in answers for consultants: the file is now encrypted, and consultants lack the EXTRACT right [5]. The access mismatch rate drops to zero for the tested prompts. The team schedules the next assessment in 30 days [1].

**What did not work.** Activity kept 200 finished project groups alive. The fix was organizational: project closure now includes a site closure step.

## SharePoint governance checklist for Copilot

**Before you expand Copilot**
- [ ] Retention baseline in place for SharePoint, OneDrive and Microsoft 365 groups (unit 8)
- [ ] Content management assessment run, results exported [1]
- [ ] Ownerless and single-owner sites listed, owners contacted
- [ ] Group expiration policy decided, ownerless notification address set [6]
- [ ] Label support for groups enabled and labels synced to Entra [3][7]
- [ ] Container labels on sensitive sites, default library labels on sensitive libraries [3][4]

**First 90 days**
- [ ] Inactive site policy and archiving for finished projects [1]
- [ ] Subsite creation stopped, flat site and hub plan agreed [2]
- [ ] Two required metadata fields in key libraries [2]
- [ ] One authoritative page or library per high-traffic topic
- [ ] Prompt test baseline recorded for two business areas

**Every 30 days**
- [ ] Rerun the assessment [1]
- [ ] Rerun the prompt set and compare
- [ ] Review exceptions and expired attestations

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Expecting Copilot to clean up | Copilot reflects permissions and content as they are [1] | Fix ownership, IA and labels first |
| Turning on group expiration without retention | Expired groups lose their data after 30 days [6] | Retention policy for groups first |
| Assuming a site label protects files | Items do not inherit container labels [3] | Default library label plus auto-labeling for files at rest [4] |
| Promising full coverage from a default library label | Files at rest stay unlabeled [4] | Auto-labeling policy for existing content |
| Encrypting with user-defined permissions everywhere | Copilot label inheritance is not supported there [5] | Use admin-defined permissions in labels for content that Copilot should work with |
| Ten required metadata columns | Users enter junk values | Two required fields, more only where needed |
| One owner per site | One departure creates an orphan | Two owners, confirmed on a schedule |
| No measurement | Nobody can prove the effort helped | Fixed prompt set, rerun every 30 days |

## Limits and licensing (as of December 2026)

| Item | Detail | Source |
|---|---|---|
| Container labels | At least one active Microsoft Entra ID P1 license in the organization to configure | [7] |
| Label sync to Entra | Up to 24 hours after `Execute-AzureAdLabelSync` | [7] |
| Default library label | E5-level plans or Purview Suite; manual labeling rights are not enough | [4][9] |
| Default library label scope | New and edited files only; existing files need the library-default auto-labeling policy (1 per tenant, 10 sites) | [4][8] |
| Group expiration | Entra ID P1 or P2 for members of groups in scope; one policy per organization; minimum lifetime 30 days | [6] |
| Deleted group restore | 30 days, not customizable | [6] |
| Content management assessment | Rerun every 30 days, Microsoft's recommendation | [1] |
| Navigation links | 500 child links per level for site, hub, global and footer navigation | [2] |

SAM licensing, including the entitlement that comes with Copilot, is explained in the [SAM article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/).

## FAQ

### What is SharePoint governance for Copilot?

It is the set of controls that make the content Copilot reads safe and reliable: owners and lifecycle for every site, a flat structure with hubs and metadata, sensitivity labels on containers and files, retention that removes outdated content, and a recurring review. Copilot respects existing permissions and policies [1], so it can only be as good as this foundation.

### Can Copilot fix a messy SharePoint tenant?

No. Copilot retrieves data through Microsoft Graph and respects the permissions and sharing settings that exist [1]. It does not repair broken inheritance, remove old copies or mark the final version. Tools such as the content management assessment and the SharePoint Admin Agent help admins find problems [1], but people still decide and fix.

### Do files inherit the sensitivity label of a SharePoint site?

No. Microsoft states that items in labeled containers "do not inherit the labels" and do not get content marking or encryption from them [3]. Use a default sensitivity label on the document library for new and edited files [4], and an auto-labeling policy for existing files.

### Does Copilot read encrypted documents?

Only if the user has the EXTRACT usage right, shown as Copy. With VIEW but not EXTRACT, Copilot will not summarize the content but can reference it with a link [5].

### What happens to a team when the Microsoft 365 group expires?

The group is deleted one day after expiration, unless activity renewed it automatically. It can be restored for 30 days. After that, data in apps such as Planner, Sites and Teams is permanently deleted, unless a retention policy keeps it [6].

### How do I measure whether Copilot answers improved?

Build a fixed set of real prompts with known correct sources. Run each prompt several times with two test accounts. Track citation accuracy, answer variance and access mismatches, fix the content, and rerun the same set after 30 days.

## Conclusion and next steps

Copilot is a mirror. Orphaned sites, drifting permissions and ten copies of every template show up in its answers. Governance for AI is therefore not an AI project. It is ownership, structure, labels and lifecycle, done consistently and measured.

Start in this order: a retention baseline so nothing important is lost, then ownership and lifecycle, then a lean structure for the areas Copilot users ask about most, then labels on containers and libraries. Close each cycle with the assessment and your prompt test. Repeat every 30 days.

Next steps:

1. Continue with unit 12 on [Teams channel types and auditing access](https://www.m365.fm/learn/course/data-security-compliance-professional/teams-channel-types-data-access/), because many SharePoint sites are in fact team and channel sites.
2. Then move to unit 13, [oversharing controls](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/), to find and fix overshared content before Copilot surfaces it.
3. Watch both videos of this unit and take the final test in the [Data Security and Compliance Professional course](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026 in this session. (S) = opened today. Dates are the "last updated" dates shown on the pages or, for pages read from Microsoft's public GitHub documentation source because the shared web-fetch budget was used up, the `ms.date` in the source file.

1. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
2. Information architecture in modern SharePoint (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/information-architecture-modern-experience (S)
3. Use sensitivity labels to protect content in Microsoft Teams, Microsoft 365 groups, and SharePoint sites (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites (S)
4. Configure a default sensitivity label for a SharePoint document library (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-default-label (S)
5. Considerations for Microsoft Purview to manage Microsoft 365 Copilot and Channel Agent in Teams for security and compliance (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-m365-copilot-considerations (S)
6. Configure the expiration policy for Microsoft 365 groups (ms.date January 15, 2025). Microsoft Learn, read from the public source file at raw.githubusercontent.com/MicrosoftDocs/entra-docs/main/docs/identity/users/groups-lifecycle.md. Published page: https://learn.microsoft.com/en-us/entra/identity/users/groups-lifecycle (S)
7. Assign sensitivity labels to Microsoft 365 groups in Microsoft Entra ID (ms.date April 3, 2026). Microsoft Learn, read from the public source file at raw.githubusercontent.com/MicrosoftDocs/entra-docs/main/docs/identity/users/groups-assign-sensitivity-labels.md. Published page: https://learn.microsoft.com/en-us/entra/identity/users/groups-assign-sensitivity-labels (S)
8. Automatically apply a sensitivity label to Microsoft 365 data (last updated December 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically (S)
9. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Learn training modules on governing SharePoint and OneDrive for Copilot, Tech Community posts on SAM and oversharing.

# Editorial notes

- Written without a pre-written source article, from Microsoft Learn research, the English video summaries in data/video_seo (wLz028kf3Ys, q_cIG2nhclE) and the German transcripts.
- Video check: "Fix SharePoint Sprawl Before Copilot" is current in its advice (two owners, 180-day confirmation, hub-and-spoke, lean metadata, retention by content type). Its hallucination and error figures are presenter illustrations, flagged in the text. The 30-day, 180-day and seven-year retention values are the video's examples, not Microsoft defaults; flagged. "SharePoint Governance for AI: Fix Microsoft 365 Failures" is mostly Power Platform engineering; only the data governance points are used. Its 5,000-item list view threshold statement was not verified against an opened page and is not repeated.
- Overlap control: SAM policies, RAC and RCD are only placed in the model and linked to the M365 Administration Professional SAM article. Oversharing reports are left to unit 13, Copilot permission inheritance to unit 16, label design to unit 3, retention mechanics to unit 8.
- Open points: default library label licensing resolved in Round A via [9]. The Microsoft 365 Copilot privacy page could not be opened (rate limit); the permission statement is cited from [1] instead. Hub permission sync behavior is not stated in [2] and is left as a check for the reader.
- WebFetch budget ran out several times; sources [6] and [7] were read from Microsoft's public GitHub source files (entra-docs) as noted in the source list.

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1] to [7].
- Word count (`wc -w`, H1 to end of conclusion): 4,553.
- Internal links: course page (3x), unit 10 (previous), unit 12 (next, 2x), units 3, 4, 5, 8, 9, 13, 14, 15; M365 Administration Professional SAM article (3x); entity mirko-peters.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Writer open point, default library label license: [9] (Purview service description, last updated November 18, 2026) lists "Apply default sensitivity labeling for SharePoint Document library" for Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5, E5 Information Protection and Governance and Purview Suite. Licensing bullet and limits table now name these plans.
- [4] reopened on Learn (last updated November 23, 2026): quotes on files at rest, "eligible premium subscription", EnableAIPIntegration, PDF and IRM prerequisites confirmed.
- Unit 15 cross-check: a 2026 auto-labeling policy type applies the library default to existing files at rest, one policy per tenant, up to 10 sites. Confirmed on Learn ([8], last updated December 1, 2026; the page does not mark it preview). One-sentence pointer with a link to unit 15 added to the default library label limits, and the limits table row updated.
- Copilot privacy page still not opened; the permission statement remains cited from [1].
- Word count (`wc -w`, H1 to end of conclusion): 4,597 (trimmed one clause to stay under 4,600).

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer defines SharePoint governance for Copilot and names the five-part model; kept.
- SEO: "Rollout checklist" renamed "SharePoint governance checklist for Copilot" (keyword in an H2). Meta title 55, description 151 characters. Course page linked twice in the article, prev/next correct (units 10 and 12).
- Expert fixes: the "governance lesson" said only encryption or DLP stop Copilot from summarizing an unlabeled file; DLP for Copilot works on labeled files, and Restricted Content Discovery can keep a site out of Copilot results. Reworded. Worked example now also removes the old org-wide sharing links that caused the salary leak (label alone left the link problem open).
- Cuts for the cap: four filler sentences.
- Word count (`wc -w`, H1 to end of conclusion): 4,595.
