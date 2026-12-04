# SEO metadata

| Field | Value |
|---|---|
| Meta title | Windows Recall vs Copilot Memory: Risks and Controls (52 characters) |
| Meta description | Windows Recall vs Copilot memory for security teams: where the data sits, who can reach it, the Recall and memory controls, DLP and eDiscovery. Dec 2026. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/windows-recall-vs-copilot-memory/` |
| Main keyword | Windows Recall vs Copilot memory |
| Search intent | Comparative and decision-oriented: "What are the real privacy and compliance risks of Windows Recall and of Microsoft 365 Copilot memory, and which controls do security and compliance teams have for each?" Audience: security, compliance and data protection practitioners |
| Secondary keywords | Windows Recall enterprise, disable Windows Recall Intune, AllowRecallEnablement, DisableAIDataAnalysis, Purview DLP for Recall, Recall snapshots eDiscovery, Copilot memory compliance, Copilot memory eDiscovery IPM.Contact, enhancedPersonalizationSetting, Copilot memory DPIA |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4563 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Windows Recall vs Copilot memory privacy enterprise" and related queries. Page one mixes Microsoft Learn ("Manage Recall") and Support pages, tech press features on Recall privacy risks (TechTarget, TechRadar, Computerworld), security vendor blogs that tell readers to disable Recall (Kaspersky, Proton) and two m365.fm pages on memory vs. Recall.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Manage Recall" | authoritative policy list, defaults, encryption design | Recall only; no comparison, no compliance view (eDiscovery, DSR, DPIA) |
| Tech press features on Recall privacy | readable risk discussion, history of the 2024 criticism | consumer angle; little on managed devices, policies or Purview DLP |
| Vendor blogs "disable Recall" | clear how-to | one answer for every case; ignore that Recall is already removed by default on managed devices |
| m365.fm user-level comparison (Copilot Productivity Professional course) | plain-language memory vs. Recall table for users | user view by design; no Recall policy baseline, no DLP for Recall, no legal hold or DPIA view |

**Gaps this article fills:** It treats Recall and Copilot memory as two separate data stores that a security and compliance team must assess: where the data lives, who can technically reach it, what eDiscovery and holds can and cannot see, and which controls exist (Recall policies, Purview DLP for Recall, the Graph control for memory, eDiscovery purge). It adds a DPIA question set and a baseline. The user-level privacy check is left to the Copilot Productivity Professional article, which is linked.

---

# Windows Recall vs Copilot Memory: A Security and Compliance Risk Assessment

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Windows Recall and Copilot memory are often lumped together, but they put data in very different places. Recall saves encrypted screen snapshots locally on a Copilot+ PC; it is "disabled and removed on managed devices" by default, users must opt in, and neither IT nor Microsoft can view the snapshots [1]. Copilot memory stores facts about each user in a hidden folder of their Exchange mailbox, is on by default, and is discoverable with eDiscovery, but Purview retention does not apply and memory actions are not audited [5]. So Recall is mainly an endpoint and data-leakage question; memory is a records and data subject rights question.

> **Key takeaways**
> - On managed devices, Recall is off and removed until an admin sets **Allow Recall to be enabled**. Even then, admins "can't enable saving snapshots on behalf of their users" [1].
> - On unmanaged Copilot+ PCs (BYOD), Recall is available by default, and there are no built-in Conditional Access policies for Recall [1].
> - Purview endpoint DLP can remove windows with sensitive content from Recall snapshots or audit them. The endpoint DLP activity list still marks this as preview [3][4].
> - Recall snapshots are out of reach for eDiscovery: IT admins "can't access or view the snapshots" [1]. Plan your legal hold position accordingly.
> - Copilot memory sits in the mailbox as `IPM.Contact` items. eDiscovery can find and purge saved and inferred memories, but custom instructions are not discoverable [5][8].
> - Memory has no Purview retention and no audit trail, and admins cannot restrict what goes in [5]. Your levers are the Graph control (tenant or one Entra group) and eDiscovery [5][7].
> - Recall reached Copilot+ PCs with Microsoft's general availability announcement of April 25, 2025, but Microsoft still calls it "Recall (preview)" there and on its Learn and Support pages as of December 2026 [1][2][11].

> **About this unit:** This is unit 17 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how [Copilot inherits broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/). This unit looks at two features that keep data about users' work and asks what that means for security and compliance. The next unit covers [data security for AI with Purview DSPM](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/).

## Two features, one fear, two different data stores

People fear both features for the same reason: "the computer remembers what I did." For a security or compliance team, that sentence hides two different systems.

- **Windows Recall** is a Windows feature on Copilot+ PCs. It saves periodic snapshots of the screen, analyzes them locally and lets the user search them in natural language. "Snapshots aren't sent to Microsoft," and the data lives on the device only [1].
- **Copilot memory** is a Microsoft 365 Copilot feature. It keeps saved memories, details inferred from chat history and custom instructions, stored "in the user's Exchange mailbox in a hidden folder" [5].

That difference decides who owns the risk. Recall belongs to endpoint management and data loss prevention. Memory belongs to the Microsoft 365, records and privacy teams. Treat them as one topic and you end up with the wrong controls on both.

For a user-level view of memory (what it stores, how to delete it, temporary chat), see the article [Copilot privacy and memory](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-privacy-and-memory/) in the Copilot Productivity Professional course. This article takes the defender's view.

### What the unit videos get right, and what is out of date

The first video is an admin guide to Copilot privacy risks in Outlook, Word, Excel, PowerPoint and OneNote. Its core message holds: Copilot respects permissions but also inherits sloppy ones, and admins should use labels, DLP, audit logs and the AI Administrator role. That role exists in Microsoft Entra and is a privileged role that can "manage all aspects of Microsoft Copilot" [9]. Assign it like any other privileged role, with just-in-time activation where you can.

The second video compares memory with Recall. Its picture of Recall as "automated and constant" collection is fair once a user opts in. Four statements need correction as of December 2026:

- It says memory stores only what you explicitly tell it. Microsoft now documents "details inferred from chat history" as part of memory [5].
- It says memory actions can be audited in Purview. Microsoft states that "memory and personalization actions don't generate audit log entries in Purview" [5].
- It says Microsoft ignores sensitive categories such as health or political views. The admin page says admins "can't restrict what type of information is added to Copilot memory" and documents no such filter [5]. Do not rely on it.
- It implies Recall archives everything unless IT steps in. On managed devices the opposite is true: Recall is removed by default and snapshots are saved only after the user opts in [1].

## The data map: where each feature keeps data

Before you discuss risk, put both features on one data map. Every row comes from Microsoft documentation.

| Question | Windows Recall | Copilot memory |
|---|---|---|
| What is stored | Periodic screen snapshots and a local vector index [1] | Saved memories, inferred chat history details, custom instructions [5] |
| Where | Locally on the device only [1] | Hidden folder in the user's Exchange Online mailbox [5] |
| Default on managed devices or tenants | Disabled and removed [1] | On (Enhanced personalization control) [5] |
| Default on unmanaged devices | Available; user must opt in to save snapshots [1] | Not device-bound |
| Protection | Always encrypted; keys in the TPM tied to Windows Hello Enhanced Sign-in Security, used in a VBS Enclave [1] | Mailbox protections such as Customer Lockbox and encryption at rest [5] |
| Who can read it | Only the user after Windows Hello; IT admins and Microsoft cannot [1] | The user; admins with eDiscovery or Graph rights [5] |
| eDiscovery | Not reachable | Saved and inferred memories as `IPM.Contact`; custom instructions not discoverable [5][8] |
| Retention control | Storage size and duration policies on the device [1] | Purview retention does not apply [5] |
| Audit | DLP audit events for sensitive content in snapshots (with DLP for Recall) [3] | No audit log entries for memory actions [5] |
| Deletion | User deletes; policy changes delete snapshots [1] | User deletes saved memories; chat history details deleted within 7 or 30 days depending on the trigger [5] |

Two rows matter most. Recall data is invisible to central compliance tools but also unreachable by anyone except the signed-in user. Memory data is reachable by compliance tools but escapes the retention and audit controls you rely on for everything else in the mailbox.

## Recall risk assessment

### What protects snapshots

Microsoft's design puts several layers between a snapshot and anyone except the user [1]:

- Recall requires a Copilot+ PC that meets the Secured-core standard, Device Encryption or BitLocker, and Windows Hello Enhanced Sign-in Security with at least one biometric option.
- Snapshots and the vector database "are always encrypted." Keys are protected by the TPM, tied to the user's Windows Hello ESS identity, and only used inside a VBS Enclave, so "other users can't access these keys."
- Users must confirm their identity with Windows Hello before Recall opens and before snapshots are accessed.
- "Recall doesn't share snapshots with other users that are signed into Windows on the same device and IT admins can't access or view the snapshots on end-user devices. Microsoft can't access or view the snapshots."

### Where the residual risk sits

Encryption is not the whole story. These residual risks come straight from Microsoft's own descriptions [1][2]:

1. **Everything on screen is in scope.** A snapshot captures whatever was visible: customer records in a web app, a colleague's chat, a document from another tenant. Sensitive information filtering is on by default and keeps items such as passwords, credit card numbers and national ID numbers out [2], but it is a classifier, not a guarantee.
2. **Filters leak at the edges.** "Parts of filtered websites can still appear in snapshots such as embedded content, the browser's history, or an opened tab that isn't in the foreground" [1].
3. **Remote sessions.** Remote Desktop Connection, VMConnect, Azure Virtual Desktop (MSI) and RAIL are filtered by default, but a remote client that does not implement screen capture protection is saved [1]. Check the clients your admins use for privileged sessions.
4. **Copies leave the store.** In the European Economic Area, users can export snapshots when the **Allow export of Recall and snapshot information** policy permits it. Exports are encrypted and user-initiated, and continuous export reminds the user every 30 days [1]. Filing feedback from Recall sends data to Microsoft, including attached screenshots [1].
5. **BYOD.** On unmanaged Copilot+ PCs, Recall is available by default, and "there aren't any built-in Conditional Access policies in Microsoft Intune or in Microsoft Entra for Recall" [1]. Any corporate data a user views on such a device can end up in their personal snapshot store.
6. **No central visibility.** Because IT cannot view snapshots, you cannot search them in an investigation or a legal matter. The flip side is that you also cannot prove what was captured.

Some things are never stored: DRM-protected content, audio, continuous video, and private browsing in supported browsers [1]. Developers can exclude a window from capture with `WDA_EXCLUDEFROMCAPTURE` [1], which is worth asking of vendors whose apps show sensitive data.

## Recall controls: a policy baseline for managed devices

### The policies

All policies are available as Policy CSP settings and as Group Policy. Storage and filtering policies "apply only to Enterprise and Education editions of Windows" [1].

| Policy (Group Policy name) | CSP | What it does |
|---|---|---|
| Allow Recall to be enabled | `AllowRecallEnablement` | Not configured: Recall stays removed. Enabled: users can use Recall. Disabled: Recall is removed and existing snapshots are deleted; a restart is required [1] |
| Turn off saving snapshots for use with Recall | `DisableAIDataAnalysis` | Snapshots are not saved by default on managed devices; enabling this policy deletes existing snapshots [1] |
| Set maximum storage for snapshots used by Recall | `SetMaximumStorageSpaceForRecallSnapshots` | 10, 25, 50, 75, 100 or 150 GB; default depends on disk size (25 GB at 256 GB) [1] |
| Set maximum duration for storing snapshots used by Recall | `SetMaximumStorageDurationForRecallSnapshots` | 30, 60, 90 or 180 days; not configured means kept until the storage limit, oldest deleted first [1] |
| Set a list of apps to be filtered from snapshots | `SetDenyAppListForRecall` | Semicolon-separated app IDs or executable names [1] |
| Set a list of URIs to be filtered from snapshots | `SetDenyUriListForRecall` | Semicolon-separated URIs; takes effect after restart [1] |
| Set Data Loss Prevention Provider | `SetDataLossPreventionProvider` | Points Recall to Purview endpoint DLP [1][3] |
| Allow export of Recall and snapshot information | `AllowRecallExport` | EEA only; not configured means users cannot export [1] |

One important limit: "Administrators can't enable saving snapshots on behalf of their users. The choice to enable saving snapshots requires individual user opt-in consent" [1]. IT can allow Recall; only the user can start it.

There is also a deployment caveat. In some commercial environments the Recall package does not deploy automatically and has to be enabled with `Enable-WindowsOptionalFeature -Online -FeatureName "Recall"` [1]. If you decide to allow Recall and nothing happens, check this first.

### Three postures

| Posture | Settings | Fits |
|---|---|---|
| **Keep removed** | Leave **Allow Recall to be enabled** not configured, or set it to disabled | Regulated teams, shared devices, privileged admin workstations, any group without a completed DPIA |
| **Allow with guardrails** | Enable Recall; set duration to 30 or 60 days; set a storage cap; deny-list line-of-business apps, HR and finance portals and admin consoles; configure Purview DLP for Recall; leave export not configured | Knowledge workers in a pilot after a DPIA |
| **Allow, user-managed** | Enable Recall with defaults | Rarely appropriate on corporate data |

Because Recall is removed by default, "keep removed" requires no action today. Write it down anyway, so a later change is a decision and not an accident.

### Purview DLP for Recall

Purview endpoint DLP can stop sensitive content from landing in snapshots. Supported content includes sensitivity-labeled Teams channels and meeting chats, labeled or sensitive files opened in Office desktop apps or in Office web apps through Microsoft Edge for Business, labeled Outlook emails, and locally stored files with labels or sensitive information types [3].

Prerequisites from Microsoft Learn [3]:

- Recall device prerequisites met, and devices onboarded to Purview endpoint DLP.
- Microsoft Intune for the Windows policies.
- Minimum versions of Windows, the anti-malware client, Teams and Office apps, plus Microsoft Edge for Business.
- **Turn off saving snapshots for use with Recall** set to disabled (this makes Recall available to opt in; it does not start it).
- **SetDataLossPreventionProvider** pointing to the Purview endpoint DLP component.

In the DLP policy editor, use an **Enterprise Applications & devices** policy and go to **Actions > Audit or restrict activities on devices > Restrictions in Windows Recall in Copilot+ PCs > Restrict content in Windows Recall**. Choose **Audit only** (no user notice, events in DLP reports) or **Block** (the sensitive content is not included in the snapshot) [3]. Enforcement works "at the window level": Recall removes only the windows the DLP provider flags and keeps the rest of the snapshot [1]. Events show up in activity explorer [3].

Two caveats. The endpoint DLP activity table lists "Create Windows Recall snapshots" as preview [4]. And removing the DLP provider policy stops future checks but leaves previously stored snapshots unaffected [1]. Configure DLP before users opt in, not after.

## Copilot memory risk assessment

The Copilot Productivity Professional article explains memory for users. For compliance teams, five facts from the admin page define the risk [5]:

1. **On by default.** "No action is required to turn on Copilot memory; you only need to turn off Copilot memory for end-users or the tenant if desired."
2. **Inferred content.** Memory includes details inferred from chat history, not just facts users chose to save.
3. **No content restriction.** Admins cannot restrict what type of information is added.
4. **No retention.** "Retention policies and retention labels configured in Purview by organization admins don't apply to Copilot memory." Saved memories stay until the user deletes them, even when the chat they came from is deleted.
5. **No audit.** Memory and personalization actions create no audit log entries in Purview.

Memory is in preview and "subject to change," and it is available to Copilot Chat users with and without a Microsoft 365 Copilot license [5]. That second point widens the scope: users without a paid Copilot license are in the assessment too.

### What this means in practice

- **Records management.** If your policy says "Copilot interactions are deleted after 90 days," memory is an exception. A fact inferred from a chat can outlive the chat. Write that into your retention schedule.
- **Investigations.** You can find memories with eDiscovery, but you cannot reconstruct when they were created or changed from the audit log.
- **Data subject requests.** Saved and inferred memories can be found and exported, but custom instructions "aren't yet discoverable" in eDiscovery and must be exported by the user [5].
- **Special categories.** A user who mentions a health condition in a chat may find it remembered. Without a content filter, the only preventive control is to switch memory off for groups that handle such data or to train users to use temporary chat.

## Copilot memory controls

### Turn memory off for a tenant or a group

The control is the Enhanced personalization setting in Microsoft Graph. Turning it off disables Copilot memory and personalized recommendations [6]. The resource `enhancedPersonalizationSetting` has two properties: `isEnabledInOrganization` and `disabledForGroup`, the ID of one Microsoft Entra group for which the control is disabled [7]. The update call is `PATCH /copilot/settings/people/enhancedpersonalization`; it needs the permission `PeopleSettings.ReadWrite.All`, and for delegated access the least privileged role is **People Administrator** [7]. As of December 2026 the resource is documented in the Graph beta reference, which Microsoft marks as subject to change [7].

When the control is off, users see custom instructions, saved memories and chat history as off and cannot turn them on. Chat history details are deleted after 30 days. Custom instructions are not removed, only no longer applied [5]. Saved memories are not deleted by the switch either, so plan their removal separately.

Because only one group ID fits in `disabledForGroup`, build a dedicated Entra group such as "Copilot memory off" and nest the populations you want in it, rather than expecting several group settings.

### Search, export and purge memory with eDiscovery

Memory uses the item class `IPM.Contact`, the same class as the user's ordinary contacts. When you export all `IPM.Contact` items for a user, memories land in the `CopilotMemory` folder [5]. From the eDiscovery documentation [8]:

- Memories match as contacts in the condition builder.
- "Inferred memories can be deleted along with other mailbox items using Microsoft Graph," through the eDiscovery purge API.
- "Deleting a conversation or message from Microsoft Purview or eDiscovery doesn't delete the associated Copilot memory."
- Before you delete AI data from a mailbox, remove holds and retention policies on it, or the data you delete is retained.

Add two lines to your data subject request runbook: search `IPM.Contact` in the `CopilotMemory` folder, and ask the user to export custom instructions from **Settings > Personalization** [5]. Handle the contacts overlap with care so you do not purge a user's real address book.

### Retention of Copilot chats is a separate control

Do not confuse memory with Copilot interactions. Prompts and responses are retained and deleted with retention policies for the **Microsoft Copilot experiences** location [10]. Memory is not. Unit 18 explains AI retention in Purview.

## Legal hold and eDiscovery: what each feature means for a matter

Suppose your legal team places a custodian on hold.

| Data | Covered by a mailbox hold? | Notes |
|---|---|---|
| Copilot prompts and responses | Yes, stored in the mailbox [10] | Find them with the **Copilot activity** condition |
| Copilot saved and inferred memories | Stored in the mailbox and discoverable [5][8] | Purview retention does not apply; check with counsel how your hold process treats memory |
| Copilot custom instructions | Not discoverable [5] | Only the user can export them |
| Recall snapshots | No; local only, IT cannot access [1] | Disabling Recall or snapshot saving by policy deletes existing snapshots [1] |

The last row deserves a deliberate decision. If a custodian's device has Recall snapshots, a policy change that removes Recall also deletes them. Agree with legal before you change Recall policies on devices of people under hold. Equally, do not present Recall as a source in a discovery plan: there is no admin path to its content.

Case handling is covered in [unit 10 on eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/), and retention design in [unit 8](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/).

## A DPIA question set for both features

Use these questions in a data protection impact assessment or a works council consultation. The answers reflect Microsoft documentation as of December 2026.

| Question | Recall | Copilot memory |
|---|---|---|
| Is processing on by default? | No on managed devices; user opt-in on all devices [1] | Yes [5] |
| Can the employer see the content? | No [1] | Yes, through eDiscovery with the right roles [5] |
| Does data leave the device or tenant? | No, except exports in the EEA and feedback [1] | Stays in the user's mailbox [5] |
| Can the organization limit what is captured? | Yes: app and URI deny lists, DLP, sensitive information filtering [1][3] | No [5] |
| Can the organization set a storage period? | Yes: 30 to 180 days [1] | No Purview retention [5] |
| Is access logged? | No access log; DLP events only for sensitive content [3] | No audit entries for memory actions [5] |
| Can the user delete data? | Yes [2] | Yes, in Settings > Personalization [5] |
| Can the organization switch it off? | Yes, by policy [1] | Yes, for the tenant or one group via Graph [7] |

Notice that the two features fail different questions. Recall scores well on employer access and storage limits but poorly on central oversight. Memory scores well on oversight but poorly on default, content control and retention.

## Worked example: a Copilot+ PC rollout at a health insurer

*Illustrative scenario.* A health insurer replaces 800 laptops with Copilot+ PCs and has Microsoft 365 Copilot for 300 users. The data protection officer asks for one assessment of "all the AI that remembers things."

**Step 1: Inventory.** The endpoint team confirms that Recall is removed on all managed devices, because **Allow Recall to be enabled** is not configured [1]. The Microsoft 365 team confirms that the Enhanced personalization control is on, so memory is active for all Copilot Chat users, licensed or not [5].

**Step 2: Recall decision.** Claims handlers see health data all day. The team keeps Recall removed for them and for all admin workstations. For a 40-person marketing pilot, they enable Recall with a 30-day duration, a 25 GB cap, deny lists for the claims portal and the HR system, Purview DLP for Recall in **Block** mode, and no export [1][3]. They configure DLP before announcing the pilot, because existing snapshots are not cleaned up later [1].

**Step 3: BYOD.** Because Recall is available by default on unmanaged Copilot+ PCs and has no Conditional Access control [1], the security team reviews which corporate apps can be opened from personal devices at all.

**Step 4: Memory decision.** Claims and HR staff discuss member health data with Copilot. Since admins cannot filter memory content and retention does not apply [5], the team creates the group "Copilot memory off", nests claims and HR in it and sets `disabledForGroup` [7]. Before the switch, those users delete their saved memories, because turning the control off does not remove them [5].

**Step 5: Runbooks.** The privacy team adds memory to the data subject request process (search `IPM.Contact`, folder `CopilotMemory`; user exports custom instructions) [5][8]. Legal adds a rule: no Recall policy changes on devices of people under hold without approval.

The DPO gets one page that says what each feature stores, who can see it and which controls apply, instead of a general "AI is safe".

## Common mistakes

- **Treating Recall and memory as one feature.** They have different owners, data stores and controls.
- **"Disabling" Recall that was never enabled.** On managed devices it is removed by default [1]. Spend the effort on BYOD and on guardrails for pilots.
- **Configuring DLP after users opt in.** Previously stored snapshots are not affected by a later DLP provider change [1].
- **Relying on website filters alone.** Embedded content, history and background tabs can still appear [1].
- **Promising memory retention or audit.** Neither exists as of December 2026 [5].
- **Assuming the memory switch deletes data.** It stops use; saved memories and custom instructions remain [5].
- **Purging `IPM.Contact` blindly.** Ordinary contacts share the item class [5].
- **Changing Recall policy on held custodians.** It deletes local snapshots [1].

## Limits and licensing (as of December 2026)

- **Recall** needs a Copilot+ PC (40 TOPS NPU, 16 GB RAM, 8 logical processors, 256 GB storage, 50 GB free to enable), Secured-core, BitLocker or Device Encryption and Windows Hello ESS with biometrics [1]. It shipped to Copilot+ PCs with the April 25, 2025 general availability announcement, which still calls it "Recall (preview)", as does the Manage Recall page [1][11]. Treat it as a released feature whose label may still change.
- **Recall storage and filter policies** apply to Enterprise and Education editions only [1].
- **DLP for Recall** requires Purview endpoint DLP, Intune and minimum client versions [3]. Endpoint DLP is included in Microsoft 365 E5/A5/G5, Microsoft 365 E5/A5/F5/G5 Information Protection & Governance and the Microsoft Purview Suite; Office 365 E5 is not listed [12]. Microsoft names no separate license for Recall protection. The endpoint DLP activity is marked preview [4].
- **Copilot memory** is in preview and available with and without a Microsoft 365 Copilot license [5].
- **The memory control** is a Graph beta API that needs `PeopleSettings.ReadWrite.All` and, for delegated use, at least the People Administrator role [7].

## FAQ

### Is Windows Recall enabled on company laptops?

Not by default. On managed devices Recall is disabled and removed until an admin allows it, and each user must still opt in to saving snapshots [1].

### Can IT read Windows Recall snapshots?

No. Microsoft states that IT admins and Microsoft cannot access or view snapshots on end-user devices [1].

### How do I disable Windows Recall with Intune?

In a Settings catalog profile, set **Allow Recall Enablement** (Policy CSP `AllowRecallEnablement`) to disabled, or leave it not configured, which keeps Recall removed. Disabling removes Recall after a restart and deletes existing snapshots [1].

### Can Purview DLP block sensitive data in Recall?

Yes. With endpoint DLP, Intune and the DLP provider policy, a DLP rule can audit or block sensitive content in Recall snapshots at the window level. The activity is marked preview [1][3][4].

### Is Copilot memory discoverable in eDiscovery?

Saved and inferred memories are, as `IPM.Contact` items in the `CopilotMemory` folder. Custom instructions are not [5][8].

### Do retention policies delete Copilot memory?

No. Purview retention policies and labels do not apply to memory [5].

### How do I turn off Copilot memory for one department?

Use the Graph setting `enhancedPersonalizationSetting` with `disabledForGroup` set to the ID of an Entra group that contains the department [7].

## Conclusion and next steps

Windows Recall and Copilot memory both "remember", but the risk lives in different places. Recall keeps a private, encrypted, local archive that nobody else can read, which is good for employee privacy and bad for central oversight. Copilot memory keeps a server-side profile that compliance can search but cannot retain, audit or filter.

Next steps:

1. Confirm that Recall is removed on managed devices and record that as a decision.
2. Assess BYOD Copilot+ PCs, where Recall is available by default.
3. For any Recall pilot, set duration, storage, deny lists and Purview DLP before users opt in.
4. Decide per population whether memory stays on; use one dedicated group for `disabledForGroup`.
5. Add memory to the data subject request runbook and Recall to the legal hold checklist.

Continue with [unit 18 on data security for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/), where Purview DSPM brings audit, DLP and retention for Copilot together. For the permission side of Copilot, revisit [unit 16](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/), and for DLP rules on Copilot itself see [unit 5 on DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/). All units are on the [course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

**Glossary on m365.fm:** [Windows Recall](https://www.m365.fm/entity/windows-recall/) · [Copilot memory](https://www.m365.fm/entity/copilot-memory/) · [Copilot+ PC](https://www.m365.fm/entity/copilot-plus-pc/) · [Endpoint DLP](https://www.m365.fm/entity/endpoint-dlp/) · [Intune](https://www.m365.fm/entity/intune/) · [eDiscovery](https://www.m365.fm/entity/ediscovery/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026. (S) = opened in this session. "Via mirror" = Purview Learn source file read from the third-party mirror github.com/merill/purview-docs-mirror because learn.microsoft.com hit a fetch limit; "via GitHub" = Microsoft's public docs source repository. Canonical URLs are given.

1. Manage Recall (preview; last updated December 10, 2025). Microsoft Learn (Windows). https://learn.microsoft.com/en-us/windows/client-management/manage-recall (S)
2. Privacy and control over your Recall experience (updated December 1, 2026). Microsoft Support. https://support.microsoft.com/windows/privacy-and-control-over-your-recall-experience-d404f672-7647-41e5-886c-a3c59680af15 (S)
3. Get started with data loss prevention protections for Recall (June 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-recall-get-started (S, via mirror)
4. Learn about Endpoint data loss prevention (August 5, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about (S, via mirror)
5. Copilot memory and personalization: admin overview (preview; last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-personalization-memory (S)
6. Control enhanced personalization privacy (last updated September 15, 2026). Microsoft Learn (Microsoft Graph). https://learn.microsoft.com/graph/control-enhanced-personalization-privacy (S)
7. enhancedPersonalizationSetting resource type and Update enhancedPersonalizationSetting (beta). Microsoft Learn (Microsoft Graph). https://learn.microsoft.com/en-us/graph/api/resources/enhancedpersonalizationsetting?view=graph-rest-beta and https://learn.microsoft.com/en-us/graph/api/enhancedpersonalizationsetting-update?view=graph-rest-beta (S, via GitHub microsoftgraph/microsoft-graph-docs-contrib)
8. Search for and delete Copilot data in eDiscovery (June 19, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-search-copilot-data (S, via mirror)
9. Microsoft Entra built-in roles: AI Administrator (permissions reference November 3, 2026; role include June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference#ai-administrator (S, via GitHub MicrosoftDocs/entra-docs)
10. Learn about retention for Copilot and AI apps (September 23, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/retention-policies-copilot (S, via mirror)
11. Copilot+ PCs are the most performant Windows PCs ever built, now with more AI features that empower you every day (April 25, 2025; "general availability (GA) of exclusive AI experiences like Recall (preview)"). Windows Experience Blog. https://blogs.windows.com/windowsexperience/2025/04/25/copilot-pcs-are-the-most-performant-windows-pcs-ever-built-now-with-more-ai-features-that-empower-you-every-day/ (S)
12. Microsoft Purview service description: Endpoint data loss prevention (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 17 "Copilot privacy, memory and Recall". Videos: 8XWScLBDfO4 (admin privacy risks of Copilot in Office apps; AI Administrator role confirmed [9]) and hbBc_Y-7Axo (memory vs. Recall; four outdated statements flagged: "only what you tell it", memory audit in Purview, sensitive category filter, Recall archives everything by default; the Vision segment is out of scope).
- Overlap: the Copilot Productivity Professional article `copilot-privacy-and-memory` uses the same two videos and has a user-level memory vs. Recall table, deletion rules and a works council example. This article does not repeat them; it adds the data map for defenders, Recall policy baseline, Purview DLP for Recall, legal hold, DPIA questions and a different worked example. It links that article once.
- Recall status (settled in Round A): Microsoft announced general availability on Copilot+ PCs on April 25, 2025 but labels the feature "Recall (preview)" in that announcement and on [1] and [2]. This article and the productivity article `copilot-privacy-and-memory` now say the same.
- DLP for Recall licensing: the service description names the plans that include endpoint DLP [12] but does not mention Recall.
- The worked example is illustrative and marked as such.
- Volatile: Recall preview status and policies [1], DLP for Recall preview [4], memory preview and controls [5][7]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1], [2], [5], [6] on Microsoft sites; [3], [4], [8], [10] via the Purview mirror; [7], [9] via Microsoft's GitHub docs repositories.
- Internal links: course page (2x), unit 16 (previous, 2x), unit 18 (next, 2x), units 5, 8, 10; Copilot Productivity Professional `copilot-privacy-and-memory`; entities windows-recall, copilot-memory, copilot-plus-pc, endpoint-dlp, intune, ediscovery, mirko-peters (all in data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4480. Meta title 52, description 153 characters. FAQ 7.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [1] on learn.microsoft.com: still "Recall (preview)" in the body, last updated December 10, 2025, no GA statement, no DLP licensing. Opened [11]: Microsoft's April 25, 2025 post announces "general availability (GA) of exclusive AI experiences like Recall (preview)". Key takeaway and limits now state both facts; the productivity article `copilot-privacy-and-memory` was aligned with the same wording and source.
- DLP for Recall licensing: added the endpoint DLP plan list from the Purview service description [12] (Office 365 E5 not listed; Recall not mentioned).
- Other claims (policies, CSP names, defaults, memory facts) unchanged; sources [3][4][8][10] remain mirror reads with canonical URLs.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; SEO table, FAQ (7), course page (2x), prev/next links (units 16 and 18) checked. Meta title 52, description 153 characters.
- Expert fixes: the DPIA row "Is access logged?" for Recall now says there is no access log, only DLP events for sensitive content (the old wording implied access logging). FAQ on disabling Recall with Intune now names the Settings catalog setting **Allow Recall Enablement** next to the CSP.
- No repetition with unit 18 or the productivity article found. Word count 4563.
