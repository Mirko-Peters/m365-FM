---
title: "Microsoft Purview DLP Explained: Locations, Actions, Limits"
summary: "Microsoft Purview DLP uses policies to stop users from oversharing sensitive data in email, files, Teams, devices and Copilot. Locations, actions, limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [dlp, purview, endpoint-dlp, sensitivity-labels, sensitive-information-types, dlp-simulation-mode]
video: hJxxJHLYt20
video_title: "Microsoft Purview Data Loss Prevention DLP   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft Purview Data Loss Prevention (DLP) helps prevent users from sharing sensitive data with people who shouldn't have it, through DLP policies."
  - "DLP policies can cover Exchange, SharePoint, OneDrive, Teams chat and channel messages, Windows and macOS devices, on-premises repositories, Fabric and Power BI, and Microsoft 365 Copilot."
  - "A DLP rule can show a policy tip, block with an override and business justification, block without override, or audit the activity."
  - "Actions in a DLP policy aren't applied while the policy runs in simulation mode, so you can measure matches before anything is blocked."
  - "Exchange DLP doesn't scan email items that already sit in a mailbox or archive. It acts on mail in motion."
  - "On an offline Windows device, endpoint DLP keeps enforcing the policies it already has. Policy changes arrive when the device reconnects."
faq:
  - q: "Does Microsoft Purview DLP stop hackers?"
    a: "Not primarily. DLP is built to catch people inside the organization who share sensitive data the wrong way, usually by mistake. Attacks on accounts and devices are the job of tools such as Microsoft Defender and Entra ID. DLP complements them by controlling what happens to the data itself."
  - q: "How long does a new DLP policy take to work?"
    a: "Microsoft Learn says policies generally take effect about an hour after being turned on. For the Microsoft Copilot, Copilot Chat and Copilot Cowork location, policy updates can take up to four hours to show up."
  - q: "Can DLP block files uploaded directly into a Copilot prompt?"
    a: "No. Microsoft Learn states that DLP can't scan the contents of files uploaded directly into prompts. It only checks the text typed into the prompt. Labeled files that Copilot retrieves from Microsoft 365 are a different case and can be restricted by policy."
  - q: "Where do I see what DLP blocked?"
    a: "DLP activity is written to the Microsoft 365 audit log and shown in Activity explorer for the last 30 days. DLP alerts stay in the Purview DLP alerts dashboard for 30 days and in the Microsoft Defender portal for six months."
  - q: "Do I need a separate DLP policy for each location?"
    a: "Not always, because one policy can include several locations. The Copilot location is the exception: it is only available in the Custom template, and selecting it disables all other locations for that policy, so Copilot needs its own policy."
---

Microsoft Purview Data Loss Prevention (DLP) is the Purview feature that detects sensitive information, such as card numbers or confidential labeled files, and stops users from sharing it with the wrong people. Each DLP policy combines three parts: the locations it watches, the conditions that identify sensitive content, and the actions it takes on a match. You define a policy once, and Purview applies it to email, SharePoint, OneDrive, Teams, Windows and macOS devices, and Microsoft 365 Copilot.

## What is Microsoft Purview DLP and what problem does it solve?

DLP is a set of policies that inspect content and activity, then warn, block or record risky sharing. Microsoft Learn describes it as a way "to help prevent their users from inappropriately sharing sensitive data with people who shouldn't have it."

The key word is *users*. DLP is not a malware filter. It covers the ordinary mistake: the spreadsheet with customer data attached to an email to a personal address, the ID number typed into a Teams chat with guests, the confidential file copied to a USB stick. For each action, a DLP policy asks three questions: what the content is, who is handling it, and where it is going.

To recognize content, policies use conditions such as [sensitive information types](https://www.m365.fm/entity/sensitive-information-types/) (pattern-based detectors for things like credit card numbers) and [sensitivity labels](https://www.m365.fm/entity/sensitivity-labels/). Microsoft Purview is the umbrella product; DLP is one of its data security solutions.

## Which locations does Microsoft Purview DLP protect?

DLP protects Microsoft 365 workloads, endpoints, on-premises repositories and AI apps from one policy console. The DLP policy reference on Microsoft Learn lists these main locations, with the data state each one covers:

| Location | Data state | Typical risk it covers |
|---|---|---|
| Exchange Online | In motion | Sensitive attachment sent to an external address |
| SharePoint and OneDrive | At rest, in use | Confidential file shared outside the intended audience |
| Teams chat and channel messages | In motion, in use | ID number pasted into a chat with guests |
| Devices (Windows, macOS) | In use, in motion | Copy to USB, print, upload to a personal cloud service |
| On-premises file shares and SharePoint | At rest | Old file servers full of unclassified data |
| Fabric and Power BI | In use | Sensitive data in semantic models |
| Microsoft Copilot, Copilot Chat and Copilot Cowork (preview) | At rest, in use | Copilot summarizing labeled content |
| Managed and unmanaged cloud apps | In motion | Sensitive data sent to a cloud app |

DLP also reaches non-Microsoft connected apps such as Box, Dropbox, Google Workspace and Salesforce, currently in preview.

## What actions can a DLP policy take?

A matching rule runs the actions you chose, from a quiet log entry to a hard block. Microsoft Learn names these outcomes:

- **Policy tip:** a pop-up that warns the user they might be sharing a sensitive item inappropriately.
- **Block with override:** the user can continue after entering a business justification, which is recorded.
- **Block without override:** the action simply fails.
- **Quarantine:** for data at rest, sensitive items can be locked and moved to a secure location.
- **Hide in Teams:** for Teams chat, the sensitive information isn't displayed.
- **Audit:** the activity is logged without stopping the user.

All DLP-monitored activity goes to the Microsoft 365 audit log and Activity explorer. Admins can also send incident reports when a rule matches.

My rule of thumb: use block with override for most business data and reserve hard blocks for content where no justification is acceptable, such as regulated identifiers going to external recipients. Overrides with justification give you data for tuning; hard blocks give you help desk tickets.

## How does Endpoint DLP protect devices?

Endpoint DLP extends DLP to Windows 10, Windows 11, certain Windows Server versions and the three latest major versions of macOS. Devices onboarded to Microsoft Defender for Endpoint are already onboarded to DLP, and you only need to turn on device monitoring. Other devices are onboarded through Intune, Group Policy, Configuration Manager or a local script.

Once onboarded, [Endpoint DLP](https://www.m365.fm/entity/endpoint-dlp/) can audit or restrict: uploads to restricted cloud domains or from unallowed browsers, paste to browsers, copy to clipboard, copy to USB, copy to a network share, printing, transfer through unallowed Bluetooth apps and copy over RDP. Capturing sensitive content in Windows Recall snapshots is a newer, preview activity on supported Windows versions.

Two limits matter in practice:

1. **Offline devices:** existing policies keep being enforced on a Windows device that is offline. New or changed policies only arrive once it reconnects. This behavior isn't supported on macOS devices.
2. **Never-saved data:** if content is never saved to a local file, Endpoint DLP can't scan or classify it. A document saved straight from Word to a USB drive without a local copy isn't inspected.

If a device policy seems to do nothing, work through the [Endpoint DLP not enforcing checklist](https://www.m365.fm/community/u/mirko-p/blog/endpoint-dlp-policy-not-enforcing-checklist/).

## How does Microsoft Purview DLP work with Microsoft 365 Copilot?

DLP for Copilot restricts what Copilot is allowed to process, not what the user can open. According to Microsoft Learn, a policy on the Microsoft Copilot, Copilot Chat and Copilot Cowork location can:

- stop Copilot from processing files and emails that carry specific sensitivity labels,
- stop Copilot from processing prompts that contain sensitive information types (preview),
- stop Copilot from running external web searches when a prompt contains sensitive data,
- restrict Copilot and Copilot Chat from processing external email (preview).

This is a policy you configure, not automatic behavior. The label-based and web-search controls require an E5 license in the tenant, the location is only available in the Custom template, and a Copilot policy can't include other locations. DLP also can't read files that users upload directly into a prompt; it only checks the typed text.

## How should you roll out Microsoft Purview DLP?

Start every policy in simulation mode, then tighten it in stages. Microsoft Learn describes the production phase as four steps: design the policy, implement it in [simulation mode](https://www.m365.fm/entity/dlp-simulation-mode/), monitor outcomes and fine-tune, then enable the control.

Simulation mode has two variants. Plain simulation applies no actions. Simulation with policy tips turns a block into a block with override, so users see the warning while you collect data.

My recommendation for a first rollout:

- Cover email, SharePoint, OneDrive, Teams and devices, not just Exchange. Each location is a separate exit.
- Keep the sensitivity label set small, for example public, internal, confidential and highly confidential, before building DLP rules on top.
- Run simulation for several weeks and review matches with the business owners of the data, not only IT.
- Remember that Exchange DLP doesn't scan existing mailbox or archive items. Mail at rest needs other controls.

For a SharePoint walkthrough, see [your first DLP policy for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-dlp-policy/). The [Purview entity page](https://www.m365.fm/entity/purview/) collects related topics.

## Sources

- https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp
- https://learn.microsoft.com/en-us/purview/dlp-policy-reference
- https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about
- https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about
