# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Sensitivity Labels: Design Guide for Copilot (58 characters) |
| Meta description | Design Microsoft 365 sensitivity labels people use: taxonomy, encryption choices, co-authoring, label policies, Copilot EXTRACT rules and inheritance. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/` |
| Main keyword | Microsoft 365 sensitivity labels |
| Search intent | Practical: "How do I design and roll out Microsoft 365 sensitivity labels that users actually apply, that do not break collaboration, and that work correctly with Microsoft 365 Copilot and agents?" Audience: security, compliance and data protection practitioners who own the label taxonomy |
| Secondary keywords | sensitivity label taxonomy, sensitivity label best practices, sensitivity labels and Copilot, EXTRACT usage right Copilot, sensitivity label inheritance Copilot, default sensitivity labels Microsoft, co-authoring encrypted files, mandatory labeling, default label policy, user-defined permissions, default library label, Double Key Encryption Copilot |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,269 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "sensitivity labels best practices design taxonomy Microsoft 365 2026" and "Microsoft 365 Copilot sensitivity labels inheritance EXTRACT". Page one is led by Microsoft Learn ("Get started with sensitivity labels", "Learn about sensitivity labels", the Copilot considerations page and the "Secure by default" deployment model), followed by Microsoft's own Inside Track story on its label rollout, the Microsoft data classification and label taxonomy page, partner handbooks (Syskit) and public-sector blueprints.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Learn about sensitivity labels" (last updated October 29, 2026) | 5,000 | complete feature reference, the "five main labels" guidance | reference, not a design method; Copilot only summarized |
| learn.microsoft.com "Get started with sensitivity labels" (April 16, 2026) | 2,500 | deployment steps, roles, scenario links | no taxonomy decisions, no collaboration trade-offs |
| learn.microsoft.com Copilot considerations (June 30, 2026) | 3,500 | precise EXTRACT and inheritance rules | assumes you already have a taxonomy |
| Syskit "Best practices for implementing sensitivity labels" | 2,000 | readable checklist | little on encryption types, co-authoring or Copilot |

**Gaps this article fills:** No ranking page joins label design (how many, which names, which encryption) with the two things that decide whether labels survive in practice: what each encryption choice does to co-authoring and to Copilot. This article gives a design method based on Microsoft's default label set, a decision table for encryption types, the Copilot rules that follow from them, and a 90-day rollout. Automatic labeling at scale is left to unit 15; container labels and library defaults as part of SharePoint information architecture are covered in the admin course and only linked here.

---

# Microsoft 365 Sensitivity Labels: Design Labels People Use, Including for Copilot

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft 365 sensitivity labels classify and optionally protect files, emails, meetings, sites and data assets. The label is stored in the item's metadata and travels with it [1]. Labels people actually use are few (Microsoft sees effectiveness drop above five main labels [1]), named for the action they trigger, and applied by default where possible. The encryption you attach decides what users can still do together and what Copilot may return: Copilot only shows content from an encrypted item if the user has the EXTRACT (Copy) usage right [4].

> **Key takeaways**
> - Start from Microsoft's default label set (Personal, Public, General, Confidential, Highly Confidential with sublabels) instead of a blank sheet [3][2].
> - Order matters. The most restrictive label goes at the bottom of the list; downgrades require a justification by default [1].
> - Turn on co-authoring for encrypted files early. It cannot be turned off in the portal later, only with PowerShell, and turning it off loses label metadata for unencrypted Office files [5].
> - User-defined permissions, expiring access and Double Key Encryption break co-authoring, default library labels or Copilot. Use them only for small, special cases [4][5][6].
> - Copilot-created content inherits the highest-priority label of its sources, and that inherited label can replace a lower-priority manual label [4].
> - Container labels do not label the files inside, and Copilot does not show them [1][4].

> **About this unit:** This is unit 3 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about designing sensitivity labels that people use, that keep collaboration working and that behave correctly with Copilot. The previous unit covers [data classification](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-classification/). The next unit covers [DLP for Fabric and Power Platform](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/).

## What the video covers and what to correct

The video for this unit, "Your Sensitivity Labels Are A Lie: The Collaborative AI Silo Crisis" (about 19 minutes), makes two arguments. First, Copilot does not create new access; it surfaces years of oversharing, such as content shared with "Everyone", at machine speed. Second, rigid labels create silos: if the final contract or budget is locked away, Copilot answers from old drafts and people redo the work. The video calls for a move "from containment to context", tiered governance for citizen-built agents and a 90-day site cleanup.

The core message is sound and matches Microsoft's own guidance that Copilot works within existing permissions and honors labels [1][4]. Four statements need a correction or a caveat as of December 2026:

1. **Restricted SharePoint Search as the "emergency brake".** Microsoft is retiring it: "Starting July 31, 2026, new enablement is blocked", and it "isn't a security boundary" [8]. Microsoft points to Restricted Content Discovery instead [8]. Unit 13, [oversharing controls](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/), covers the replacements.
2. **Library default labels "at rest".** The video says the default label of a library is applied automatically to files at rest. The documentation says the opposite: the library default label "doesn't apply to existing files at rest in SharePoint". It labels new uploads and files that are edited [6]. For files at rest you need service-side auto-labeling. Since 2026, a dedicated policy type also applies a library's default label to existing files, one policy per tenant with up to 10 sites [11]; see unit 15 on [automatic labeling](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/).
3. **Statistics.** The video says manual label coverage "rarely" exceeds 10%, DLP events rise 300% after Copilot, and 40% of time saved is lost to rework. No sources are named. Treat them as illustrations, not benchmarks.
4. **"The industry mandates attribute-based access control by 2026."** There is no such mandate in Microsoft's documentation. Context-based controls exist (for example Conditional Access authentication contexts applied to SharePoint sites through labels [7]), but labels remain the core mechanism Copilot honors [1][4].

## How a label actually works

A few mechanics decide almost every design question [1]:

- **One label per item.** A document, email or container carries exactly one sensitivity label.
- **Stored in metadata, in clear text.** The label stays with the content wherever it is saved, and other apps can read it and act on it.
- **Priority by order.** The least restrictive label sits at the top of the list, the most restrictive at the bottom. Removing a label or choosing a lower one requires a justification by default.
- **Scopes.** A label can apply to **Files & other data assets** (always selected), **Emails**, **Meetings** (needs files and emails too) and **Groups & sites** (containers). The scope controls which settings you can configure and where the label appears.
- **Protection is optional.** A label can just classify. Or it can encrypt, add headers, footers and watermarks, or control access to a container.
- **Deleting a label** does not remove it from content, and encryption keeps working.
- **Published to people.** Unlike retention labels, sensitivity labels are published to users and groups through label policies. Changes can take up to 24 hours to reach everyone.

Two more facts shape the taxonomy. Sublabels "don't inherit any settings" from their parent except the color, and a parent with sublabels cannot be applied by itself. Microsoft is replacing parent labels with **label groups**, which look the same to users [1]. And if you still use parent labels, never pick a parent as the default label or as an auto-label target, because it cannot be applied [1].

## Design rule 1: fewer labels than you think

Microsoft's guidance is unusually concrete: "Real-world deployments show that effectiveness is noticeably reduced when users have more than five main labels or more than five sublabels per main label" [1]. A tenant can hold 1,000+ labels, but only 500 if they apply encryption with fixed users and permissions [1]. The limit that matters is human attention, not the service.

Practical consequences:

- Do not mirror your full data classification policy one to one. Data classes (unit 2) can be many; labels are the handful of actions people choose from.
- Use sublabels for audience ("All Employees", "Specific People"), not for departments. "Confidential \ HR" and "Confidential \ Finance" multiply quickly and say nothing about what happens to the file.
- If a department needs its own encrypted label (for example a board label), make it a sublabel of Highly Confidential and publish it only to that group. Label policies are scoped to users and groups [1].

## Design rule 2: start from Microsoft's default set

If your tenant has no published labels, Microsoft creates default labels and a default label policy for new customers with an eligible license, and existing customers can activate them from DSPM under **Actions > Setup tasks > Protect your data with sensitivity labels** [3]. Even if you build your own, this set is a tested starting point [3]:

| Label | Protection in the default set |
|---|---|
| Personal | none |
| Public | none |
| General \ Anyone (unrestricted), General \ All Employees (unrestricted) | none |
| Confidential \ Anyone (unrestricted) | footer "Classified as Confidential"; recommended for 1 to 9 credit card numbers |
| Confidential \ All Employees | encryption, all users in the org as Co-Author (now Editor); footer; recommended for 10 or more credit card numbers |
| Confidential \ Trusted People | user-defined permissions (Encrypt-Only in Outlook, prompt in Word, PowerPoint, Excel); footer |
| Highly Confidential | watermark "HIGHLY CONFIDENTIAL" |
| Highly Confidential \ All Employees | encryption, all users in the org as Co-Author (now Editor); footer |
| Highly Confidential \ Specific People | user-defined permissions (Do Not Forward in Outlook, prompt in Office); footer |

The default policy publishes the labels to all users, sets **General \ All Employees (unrestricted)** as the default for documents, emails and meetings, and requires a justification to remove or lower a label [3]. It also creates auto-labeling policies for credit card numbers that run in simulation first [3]. Get started guidance recommends the same names if you have no taxonomy [2].

Two edits most organizations make to this set: they remove or restrict the user-defined permission sublabels (see the encryption table below), and they rename "Anyone (unrestricted)" to something that says what users may do, such as "Can share externally".

## Design rule 3: choose encryption by what must still work

Encryption is where collaboration and Copilot break. Each option below is a label setting; the right column is what it costs.

| Encryption choice | Co-authoring and AutoSave | Default library label | Copilot | Use it for |
|---|---|---|---|---|
| None (classify and mark only) | works | works | returns content per normal permissions | most content |
| Assign permissions now, whole organization or groups, Editor (formerly Co-Author) or Owner | works once co-authoring is enabled [5] | works [6] | works: Editor and Owner include EXTRACT, Full control always does [4][10] | Confidential and Highly Confidential defaults |
| Assign permissions now, Viewer or Restricted Editor (formerly Reviewer), neither includes EXTRACT [10] | works | works | Copilot "won't summarize this content but can reference it with a link" [4] | content people may read or edit but not reuse |
| Let users assign permissions (user-defined) | "supported with specific versions and limitations" [5] | not supported [6] | no label inheritance into new content; unopened files not accessible in most cases [4] | rare, ad hoc cases |
| Access expires (any value other than Never) | not supported [5] | not supported [6] | follows EXTRACT | time-limited external projects |
| Double Key Encryption | not supported [5] | not supported [6] | "Copilot and agents can't access this data" [4] | a very small set of regulated data |
| Do Not Forward (email) | n/a | n/a | no EXTRACT, so not returned [4] | sensitive mail to named people |
| Encrypt-Only (email) | n/a | n/a | includes EXTRACT [4] | external mail that must stay encrypted |

The pattern: labels that grant fixed permissions to known groups keep co-authoring, library defaults and Copilot working. Labels that let users decide, expire or require a second key give stronger isolation and break at least one of them. That is the "silo" the video talks about, and it is a design choice, not a product flaw.

Watch the permission level names. In the Purview portal and in the custom permissions dialog of Word, Excel and PowerPoint for Windows (version 2411 and later), Reviewer is now **Restricted Editor**, Co-Author is **Editor** and Co-Owner is **Owner**; other apps and some pages, including the default label page [3], still use the old names [10]. Restricted Editor can save and edit but has no Copy right, so Copilot will not summarize the file even for people who may change it [4][10]. If you want editors to use Copilot, pick Editor or a custom set that includes Copy (EXTRACT).

For more depth on each encryption mode, see our post on [encryption with labels in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/encryption-with-labels-in-microsoft-365-the-complete-guide/).

## Turn on the plumbing first

Three tenant settings must be in place before labels feel normal to users:

1. **Labels for Office files in SharePoint and OneDrive.** This lets Office for the web open, co-author, search, eDiscover and DLP-scan encrypted documents [2]. It is also required for library default labels and SharePoint auto-labeling [3][6].
2. **Co-authoring for files with sensitivity labels.** Purview portal > **Settings** > **Solution settings** > **Information Protection** > **Co-authoring for files with sensitivity labels** > turn on > **Apply**. Wait 24 hours [5]. It needs at least the DLP Compliance Management or Information Protection Admin role and Microsoft 365 Apps from version 2107 (Current Channel or Monthly Enterprise Channel) or 2202 (Semi-Annual Enterprise Channel) on Windows [5]. If labels for SharePoint and OneDrive are not on yet, this step turns them on [5].
3. **PDF support,** so encrypted PDFs open in Microsoft Edge [2].

Read the co-authoring page before you click. The setting changes where label metadata is stored for Word, Excel and PowerPoint files. You cannot turn it off in the portal; only `Set-PolicyConfig -EnableLabelCoauth:$false` does that, and then label information for unencrypted files that used the new format "will be lost" [5]. Older apps are a risk too: an Excel version that does not support the new metadata can delete the label from an unencrypted file on save [5]. Inventory old Office builds, the OneDrive sync app and anything using the MIP SDK below version 1.7 first [5].

## Label policies: the settings that drive adoption

Label policy settings matter more for adoption than the labels themselves [1]:

- **Default label.** Set one for documents, emails and meetings. Microsoft warns it is "usually not a good idea" to use an encrypting label as the default for documents [1]. General is the usual choice.
- **Mandatory labeling.** Users must label before saving or sending. Without a default label, "mandatory labeling can frustrate your users with the frequent prompts" [1]. Use both together or neither.
- **Justification for downgrade.** On by default for lower-priority changes; prompts once per app session [1]. The justifications are audit data; review them.
- **Help link.** Point it to a one-page internal guide with examples, not to the full policy [1].
- **Policy order.** If a user is in several policies, the setting from the policy with the highest order number wins [1]. Keep a simple base policy for everyone and a few small add-on policies for special labels.

## Labels and Copilot: the rules that matter

Microsoft 365 Copilot, Copilot Chat and agents "recognize and use the sensitivity labels" you apply [1]. The details decide whether that protects you or surprises you [4].

**EXTRACT decides what Copilot can show.** For encrypted content, Copilot checks the user's usage rights and returns data "only if the user is granted permissions to copy (the EXTRACT usage right)" [1]. With VIEW but not EXTRACT, Copilot will not summarize the item, but it can link to it, and if the user has the file open, Copilot is not available in that app [4]. The person who applied encryption always has EXTRACT [4].

**Unopened files with user-defined permissions are mostly out of reach.** Copilot cannot access unopened documents in SharePoint and OneDrive that use user-defined permissions, unless the label is a default library label that extends SharePoint permissions to downloads or the user references the file directly with "/", and in both cases only with EXTRACT [4].

**Label inheritance.** When Copilot creates content from labeled sources, it uses the highest-priority label [1]. Unlike other automatic labeling, the inherited label replaces a lower-priority label even if a user applied it manually; it does not replace a higher-priority label [4]. If the inherited label cannot be applied (read-only file, missing EXPORT or Full control on an encrypted file, label not published to the user), Copilot does not add the text [4]. Inheritance does not work when the source uses user-defined permissions or encryption applied outside a label [4].

**What Copilot does not see.** Labels that protect Teams meetings and chat are not recognized, so meeting or channel chat content shows no label and cannot pass one on [4]. Container labels are not inherited by items, so a team labeled Confidential does not make its chat messages show "Confidential" in Copilot Chat [4]. Labels from other organizations are not recognized [4].

**Double Key Encryption excludes Copilot entirely** [4]. That is useful for a very small set of data and a productivity loss everywhere else.

**Channel Agent in Teams** shows the highest-priority label and uses it for inheritance, but it does not check permissions for every user in the channel, so it could summarize an item some members cannot open [4]. If you allow it, keep encrypted labels out of shared channels.

What labels do not do: stop Copilot from using a labeled, unencrypted file a user can open. For that you need DLP for Copilot, which is the topic of unit 5, [DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/).

## Labels for collaboration spaces

Two features carry labels into SharePoint and Teams. The admin course covers them as part of [information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/); here is only the security view.

- **Container labels** (scope Groups & sites) set privacy, guest access, sharing and device rules on a team or site. They "don't label the items" inside [1], and Copilot does not show them [4]. Never treat a Confidential team label as file protection. Our post on [container vs file labeling](https://www.m365.fm/community/u/mirko-p/blog/container-vs-file-labeling-confusion-explained/) has examples.
- **Default library labels** apply to new and edited files that have no label or a lower-priority automatic or default label [6]. They never override a manually applied label, do not touch files at rest, and do not work with user-defined permissions, expiring access, DKE or IRM-enabled libraries [6]. Labeling is immediate in Office for the web and delayed after upload or desktop save [6]. They need an eligible premium license; manual labeling rights alone are not enough [6][7].

## Beyond Office files

Labels with the **Files & other data assets** scope also apply to Microsoft Fabric items, and labels can be extended to assets in the Purview Data Map (preview) [1]. In Fabric, labels propagate downstream to dependent items and follow data exported from Power BI to Excel, PDF and PowerPoint [9]. Applying labels to Power BI items needs a Power BI Pro or PPU license on top of the labeling license [9]. Unit 4 shows how labels drive DLP and protection policies in Fabric.

## A 90-day rollout

| Phase | Days | Work |
|---|---|---|
| Decide | 1 to 15 | Pick the taxonomy (five or fewer main labels), decide per sublabel: no encryption, fixed group permissions, or special case. Write the one-page help guide. |
| Plumbing | 10 to 25 | Enable labels for SharePoint and OneDrive, co-authoring and PDF [2][5]. Inventory old Office and SDK versions first [5]. |
| Pilot | 25 to 50 | Publish to 50 to 200 users, default label General, justification on, mandatory off [1]. Test Copilot with labeled and encrypted test files [4]. |
| Defaults | 45 to 70 | Set library default labels on the most sensitive libraries [6]. Turn on mandatory labeling with a default label [1]. |
| Scale | 60 to 90 | Publish to everyone. Review downgrade justifications and the content explorer weekly. Hand files at rest to auto-labeling (unit 15). |

## Worked example 1: the M&A deck and Copilot

*Illustrative company and numbers.* A 3,000-person manufacturer runs an acquisition project. The deal folder sits in a SharePoint site that is shared with "Everyone except external users" from an old migration. A junior analyst asks Copilot for "recent strategy changes" and gets a summary of the unannounced deal.

The fix has two parts. First, permissions: the site loses the broad group, which is the real cause (see unit 16, [Copilot and broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/)). Second, a label that survives the next mistake:

1. Create **Highly Confidential \ Project Falcon** with encryption: assign permissions now to the deal team group as Editor (formerly Co-Author), the advisors' group as Viewer [4][10].
2. Publish it only to the deal team through a small label policy [1].
3. Set it as the default library label on the deal library, so new and edited files are labeled automatically [6]. Existing files stay unlabeled because the default does not touch files at rest [6]; add the site to the library-default auto-labeling policy [11].
4. Test with Copilot: a deal team member gets summaries. An advisor gets links but no summaries, because Viewer lacks EXTRACT [4][10]. A junior analyst gets nothing, because encryption grants them no rights.
5. When a team member asks Copilot to draft a board memo from the deck, the new memo inherits Project Falcon, even if the author had labeled the empty draft General [4].

## Worked example 2: "Specific People" breaks the board pack

*Illustrative company.* A company used the default **Highly Confidential \ Specific People** label for board packs. The secretary chooses recipients each time. Complaints follow: two directors cannot edit the pack at the same time, Copilot cannot draft a summary from the stored pack, and a library default label could not be set on the board library.

All three are documented behaviors of user-defined permissions: limited co-authoring [5], no default library label [6], and no access for Copilot to unopened files of this type in most cases plus no inheritance into new content [4]. The team replaces the label for board work with **Highly Confidential \ Board**, which assigns permissions to a board security group as Editor (formerly Co-Author), and keeps "Specific People" only for ad hoc email. Co-authoring, library defaults and Copilot work again for the right people, and the board group, not each user, now defines access.

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| Ten or more main labels | users guess or pick the first one [1] | five or fewer main labels |
| Department labels | taxonomy grows, meaning blurs | sublabels by audience, policies by department |
| Encrypting default label for documents | lockouts, broken workflows [1] | General as default |
| Mandatory labeling without a default | constant prompts [1] | set both |
| User-defined permissions as standard | breaks co-authoring, defaults and Copilot inheritance [4][5][6] | fixed group permissions |
| Treating a team label as file protection | files inside stay unlabeled [1] | library default or auto-labeling |
| Enabling co-authoring without checking old apps | labels lost on save in old Excel [5] | inventory versions first |
| Expecting labels to block Copilot on unencrypted files | labels alone do not stop it [4] | DLP for Copilot (unit 5) |
| DKE "just in case" | Copilot excluded, co-authoring gone [4][5] | reserve for a tiny data set |

## Limits and licensing (as of December 2026)

- **Manual labeling:** included in Microsoft 365 E3, E5, F1, F3, Business Premium, Office 365 E3 and E5, EMS E3 and E5 and others [7].
- **Automatic labeling (client and service side) and default library labels:** Microsoft 365 E5, Office 365 E5, Microsoft 365 E5 Information Protection and Governance, Microsoft Purview Suite and related plans [7].
- **Power BI labels:** Microsoft 365 E3 or higher for labeling, plus Power BI Pro or PPU to apply labels to Power BI items [7][9].
- **Number of labels:** 1,000+ per tenant, 500 with fixed-permission encryption [1].
- **Propagation:** up to 24 hours for label and policy changes [1][3]; 24 hours after enabling co-authoring [5].
- **Copilot gaps:** Teams meeting and chat labels, container labels and labels from other organizations are not recognized by Copilot [4].

## FAQ

### How many sensitivity labels should we have?

As few as possible. Microsoft reports that effectiveness drops when users have more than five main labels or more than five sublabels per label [1].

### Does Copilot respect sensitivity labels?

Yes. Copilot and agents recognize labels, show them in answers and pass them on to new content [1][4]. But a label without encryption does not keep content out of answers: unencrypted labeled content is returned like any other content the user can open, unless DLP for Copilot blocks it.

### Can Copilot read encrypted files?

Only if the user has the EXTRACT (Copy) usage right. Editor and Owner include it; Viewer and Restricted Editor do not, so Copilot links to the file but does not summarize it. Double Key Encryption keeps Copilot out completely [4][10].

### Do Copilot-generated documents get a sensitivity label?

Yes, through label inheritance: new content gets the highest-priority label of its sources, and that label replaces a lower-priority label, even a manual one [1][4].

### Why can't we co-author a labeled Word document?

Either co-authoring for labeled files is not enabled in the tenant, an app is too old, or the label uses user-defined permissions, expiring access or Double Key Encryption, which limit or block co-authoring [5].

### Does a sensitivity label on a Team protect the files in it?

No. Container labels control the team or site settings and "don't label the items" in it [1]. Use a default library label or auto-labeling for the files [6].

### What are Microsoft's default sensitivity labels?

Personal, Public, General, Confidential and Highly Confidential, with sublabels such as All Employees, Anyone (unrestricted), Trusted People and Specific People, published to all users with General \ All Employees (unrestricted) as default [3].

## Conclusion and next steps

Sensitivity labels succeed when they are few, defaulted and predictable. The taxonomy is the easy part. The hard decisions are the encryption settings, because they decide whether people can still co-author, whether library defaults work and what Copilot may show and pass on. Fixed group permissions with EXTRACT keep work flowing; user-defined permissions, expiry and Double Key Encryption are special tools for small data sets.

Next steps for this week:

1. Compare your current labels with Microsoft's default set and the five-label guidance.
2. Mark every encrypting label in your tenant with its encryption type and check it against the table above.
3. Check Office and SDK versions, then enable co-authoring for labeled files.
4. Test Copilot with three files: unencrypted, encrypted with Editor, encrypted with Viewer or Restricted Editor.

Continue with unit 4, [DLP for Fabric and Power Platform](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/), and later unit 15 on [automatic labeling](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/) for content at rest. All units are on the [course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365, Copilot, Purview and data governance.

# Sources

1. Learn about sensitivity labels (last updated October 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/sensitivity-labels (S)
2. Get started with sensitivity labels (last updated April 16, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/get-started-with-sensitivity-labels (S)
3. Default sensitivity labels and policies to protect your data (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/mip-easy-trials (S)
4. Considerations for Microsoft Purview to manage Microsoft 365 Copilot and Channel Agent in Teams for security and compliance (last updated June 30, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot-considerations (S)
5. Enable co-authoring for files encrypted with sensitivity labels (last updated January 14, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/sensitivity-labels-coauthoring (S)
6. Configure a default sensitivity label for a SharePoint document library (last updated November 23, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-default-label (S)
7. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
8. Restricted SharePoint Search (last updated July 6, 2026). Microsoft Learn (SharePoint). https://learn.microsoft.com/en-us/sharepoint/restricted-sharepoint-search (S)
9. Information protection in Microsoft Fabric (ms.date July 13, 2026). Microsoft Learn (Fabric). https://learn.microsoft.com/en-us/fabric/governance/information-protection (S)
10. Configure usage rights for the Azure Rights Management service (ms.date August 27, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/rights-management-usage-rights (S)
11. Automatically apply a sensitivity label to Microsoft 365 data (last updated December 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/apply-sensitivity-label-automatically (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 3 "Sensitivity labels". Video: 65epJ4cQxig "Your Sensitivity Labels Are A Lie: The Collaborative AI Silo Crisis" (19:06). Summary and German transcript in repo data were used. Flagged in the text: Restricted SharePoint Search presented as current (retiring, new enablement blocked since July 31, 2026 [8]); library default labels said to apply at rest (contradicted by [6]); unsourced statistics (10% coverage, 300% DLP events, 40% rework); an "industry mandate" for ABAC by 2026 (no source).
- Boundaries: unit 2 covers classifiers; unit 5 DLP for Copilot; unit 13 oversharing tools; unit 15 auto-labeling at rest; unit 16 Copilot permissions. The admin course article `information-architecture-for-copilot` covers container vs file labels and library defaults as IA; linked once, only the security view is given here.
- Source access: all sources except [9] opened today with WebFetch on Microsoft Learn. [9] was read today from Microsoft's public documentation source file on GitHub (MicrosoftDocs/fabric-docs, main branch) because the shared web fetch budget ran out; date is its `ms.date`.
- Our recommendations, not Microsoft statements: renaming "Anyone (unrestricted)", the 90-day plan, sublabels by audience rather than department, both worked examples (illustrative), "use both mandatory and default or neither" wording (built on [1]).
- Permission level names (resolved in Round B): [10] confirms Reviewer > Restricted Editor, Co-Author > Editor, Co-Owner > Owner in the Purview portal and the Office for Windows custom permissions dialog (2411+); Editor and Owner include Copy (EXTRACT), Viewer and Restricted Editor do not.
- Volatile, recheck: label groups replacing parent labels [1]; Data Map label extension preview [1]; Channel Agent limits [4]; "Extend protection on download" preview [6].

## Review log

### Round 1: draft 2026-12-04

- Draft written from course data, the English summary and German transcript of 65epJ4cQxig, and nine Microsoft sources opened or read today.
- Internal links: course page (3x), units 2 and 4 (previous, next), units 5, 13, 15, 16; admin course article `information-architecture-for-copilot` (file exists in `imports/courses/en/`); blog posts `encryption-with-labels-in-microsoft-365-the-complete-guide` and `container-vs-file-labeling-confusion-explained` (keys present in `data/sidebar_related.json`); entity `mirko-peters`. Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,069.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Co-Author and EXTRACT (writer open point): [4] names "Editor" and "Owner" as the permission levels that include EXTRACT. Microsoft renamed the label permission levels in late 2024 (Co-Author became Editor, Co-Owner became Owner); the article now says "Editor (formerly Co-Author)" in the encryption table and both worked examples, so the Copilot claim rests on [4]. The default label table keeps "Co-Author" because [3] still uses that name. The Microsoft usage rights page (learn.microsoft.com/purview/rights-management-usage-rights) could not be opened today because the shared WebFetch budget and the hourly fetch limit were exhausted; Round B should open it once to confirm the rename mapping.
- [9] rechecked from MicrosoftDocs/fabric-docs on GitHub (main, raw.githubusercontent.com, because Learn fetches were exhausted): unchanged, ms.date July 13, 2026.
- Licensing lines checked against [7] (service description, WebFetch today): auto-labeling SKUs include Office 365 E5 and E5 Information Protection and Governance, as stated.
- Consistency: label licensing matches units 1, 2 and 4.

### Round B: critic/SEO/expert 2026-12-04

- Permission level names: Learn WebFetch hit the hourly limit twice today, so the usage rights page [10] was read from a public mirror of its Learn source file (canonical URL as listed, ms.date August 27, 2025). Footnote 3 there: in the Purview portal and the Office for Windows custom permissions dialog (2411+), Reviewer is now Restricted Editor, Co-Author is Editor, Co-Owner is Owner; other apps keep the old names. Editor and Owner include Copy (EXTRACT); Viewer and Restricted Editor do not. "Editor (formerly Co-Author)" is correct and kept.
- Fixes: added [10]; encryption table row for non-EXTRACT levels now names Viewer and Restricted Editor; new paragraph on the renamed levels and why Restricted Editor blocks Copilot summaries for editors; default label table shows "Co-Author (now Editor)"; worked example 1 and next steps use Viewer instead of "view-only level"; new FAQ "Can Copilot read encrypted files?"; the "Does Copilot respect sensitivity labels?" answer no longer repeats it.
- SEO: keyword in H1, intro and title; 7 FAQs; course page linked twice; previous (unit 2) and next (unit 4) links correct. Word count (`wc -w`, H1 to end of conclusion): 4,238.
- Open: an editor should confirm [10] once directly on learn.microsoft.com.

### Round A follow-up (unit 15 cross-check) 2026-12-04

- Unit 15 found a 2026 auto-labeling policy type that applies a library's default label to existing files at rest (one policy per tenant, up to 10 sites). Confirmed today on Learn, "Automatically apply a sensitivity label to Microsoft 365 data" (last updated December 1, 2026), added as [11]. Pointer added to video correction 2 with a link to unit 15; worked example 1 step 3 now points to that policy instead of asking owners to resave files. [6] (last updated November 23, 2026) still says the library default itself doesn't apply to files at rest, so the existing statements stay.
- Word count (`wc -w`, H1 to end of conclusion): 4,269.
