---
title: "Turn Off Copilot Memory and Windows Recall: User and Admin Steps"
summary: "Turn off Copilot Memory in Settings > Personalization and stop Recall snapshots in Windows settings. User steps, admin controls and what happens to stored data."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [copilot-memory, windows-recall, copilot-chat, copilot-plus-pc, ediscovery]
video: hbBc_Y-7Axo
video_title: "Windows Recall vs Copilot Memory: Why One Is Scarier"
video_date: 2026-10-26
keypoints:
  - "Copilot Memory saves facts you ask it to keep, plus details inferred from chat history and your custom instructions. Copilot Chat shows a \"Memory updated\" notice when it saves something."
  - "Turning off the Saved memories toggle stops new memories but doesn't delete existing ones. Delete them separately in the Saved memories pane."
  - "Admins turn off Copilot Memory with the enhanced personalization control, for the whole tenant or for one Microsoft Entra group."
  - "Copilot memories sit in a hidden folder of the user's Exchange mailbox, are searchable with eDiscovery, and Purview retention policies don't apply to them."
  - "Windows Recall is off by default for users and disabled and removed by default on managed devices. Snapshots stay encrypted on the Copilot+ PC."
  - "Disabling the Allow Recall to be enabled policy removes Recall from the device and deletes snapshots that were saved before."
faq:
  - q: "Does deleting a Copilot chat also delete the memories created from it?"
    a: "No. Microsoft states that deleting a chat doesn't delete saved memories generated from that chat. Delete the saved memory itself in the Saved memories pane. Details inferred from chat history are removed within seven days once all chats that contained them are deleted."
  - q: "Can I use Copilot without memory but keep my custom instructions?"
    a: "Yes. Custom instructions, Saved memories and Chat history are separate controls under Settings > Personalization. You can turn off Saved memories and Chat history and keep Custom instructions on, as long as your admin hasn't turned off enhanced personalization for you."
  - q: "Do Recall snapshots go to Microsoft or OneDrive?"
    a: "No. Microsoft says Recall processes and stores snapshots locally on the Copilot+ PC, uses no cloud connection to save or analyze them, and doesn't share snapshots or related data with Microsoft or third parties. IT admins can't view snapshots on users' devices either."
  - q: "Can an admin force Recall to save snapshots for users?"
    a: "No. Microsoft Learn states administrators can't enable saving snapshots on behalf of users. Admins can only make Recall available, after which each user decides whether to opt in."
  - q: "Can admins restrict what Copilot Memory stores?"
    a: "No. Microsoft Learn says admins can't restrict what type of information is added to Copilot memory. The available lever is to turn the feature off for the tenant or a group through the enhanced personalization control."
---

To turn off Copilot Memory, open Copilot, go to **Settings and more > Chat settings > Personalization** and switch **Saved memories** to Off. To stop Windows Recall, go to **Settings > Privacy & security > Recall & snapshots** and turn off **Save snapshots**. Neither switch deletes existing data, so delete stored memories and snapshots as a separate step.

Both features "remember" things, but they work in opposite ways, with different controls, defaults and admin options. The Copilot steps below apply to Microsoft 365 Copilot and Copilot Chat. Each section covers the user switch first, then the admin control.

## What is the difference between Copilot Memory and Windows Recall?

Copilot Memory stores facts about you in your Microsoft 365 account. Windows Recall stores screenshots of your screen on one device.

[Copilot Memory](https://www.m365.fm/entity/copilot-memory/) is a personalization feature of Copilot Chat. It keeps saved memories (things you explicitly ask it to remember), details inferred from chat history, and custom instructions. [Windows Recall](https://www.m365.fm/entity/windows-recall/) is a Windows feature exclusive to Copilot+ PCs that saves snapshots of your screen so you can search what you've seen.

| | Copilot Memory | Windows Recall |
|---|---|---|
| What it keeps | Facts, preferences, chat-history details, custom instructions | Screenshots of the screen and a searchable index |
| Where | Hidden folder in your Exchange mailbox | Locally on the Copilot+ PC, encrypted |
| Default for users | On, unless the admin turned it off | Off until the user opts in |
| Default on managed devices | Enhanced personalization is on | Disabled and removed |
| Visible signal | "Memory updated" notice in Copilot Chat | Recall settings require Windows Hello confirmation |
| Admin can read the content | Saved and inferred memories via eDiscovery | No |
| User control | Settings > Personalization | Settings > Privacy & security > Recall & snapshots |

## How do you turn off Copilot Memory in Microsoft 365 Copilot?

Switch off **Saved memories** in the Personalization settings, then delete what was already stored.

1. In the Copilot app or Copilot Chat, select **... Settings and more** at the top right.
2. Go to **Chat settings > Personalization**.
3. On the **Saved memories** tile, select **Manage saved memories** and set the toggle to **Off**.
4. To remove what's stored, use the **Delete** icon next to a memory or **Delete all memories**.

Turning off the toggle doesn't delete memories that were already saved. Memory also learns from past chats: turn off **Chat history** (for work accounts it can appear as **Chat history & work insights**) to stop that. According to Microsoft Learn, details from chat history are deleted after 30 days once that control is off.

For a single item, you can ask Copilot "What do you know about me?" and then ask it to forget a specific detail. Microsoft notes that deleting the saved memory and turning off chat history are separate steps for full removal.

My rule of thumb: if you only dislike one remembered fact, delete that fact. Turning memory off completely also removes the main benefit: you no longer have to repeat your formatting and tone preferences in every chat.

## How do admins disable Copilot Memory for the tenant or a group?

Admins use the **enhanced personalization** control, which is on by default. Copilot Memory depends on it, so turning the control off disables memory.

The control is set through Microsoft Graph with the `enhancedPersonalizationSetting` resource. It has two properties: `isEnabledInOrganization` for the whole tenant and `disabledForGroup`, which takes the ID of a Microsoft Entra group whose members lose the feature. The resource is currently documented in the Graph beta API. When the admin control is off, users see Custom instructions, Saved memories and Chat history as turned off and can't turn them on.

Two details matter for compliance teams:

- **eDiscovery works, retention doesn't.** Saved and inferred memories are discoverable with eDiscovery (item class `IPM.Contact`, folder `CopilotMemory`). Purview retention policies and labels don't apply to Copilot memory, and custom instructions aren't discoverable yet.
- **No audit trail for memory actions.** Microsoft Learn states that memory and personalization actions don't generate audit log entries in Purview. Don't promise your auditors a log of who saved or forgot what.

Microsoft labels Copilot personalization and memory as preview and subject to change, so check the documentation before changing policies. For the wider picture of where Copilot keeps data, see [Copilot data retention, residency and storage](https://www.m365.fm/community/u/mirko-p/blog/copilot-data-retention-residency-and-storage-explained/).

## How do you stop Windows Recall from saving snapshots?

On the PC, go to **Settings > Privacy & security > Recall & snapshots** and turn off **Save snapshots**. Delete existing snapshots on the same page.

Recall is off by default, and each user has to opt in. Every time you launch Recall or change its settings, Windows asks you to confirm your identity with Windows Hello, and saving snapshots requires a biometric sign-in option (face or fingerprint). The same settings page lets you filter apps and websites out of snapshots, and sensitive information filtering (passwords, national ID numbers, credit card numbers) is on by default. You can also remove Recall completely through **Turn Windows features on or off**.

For managed devices, Microsoft Learn documents these policies under **Windows Components > Windows AI**:

- **Allow Recall to be enabled** (`AllowRecallEnablement`): set to Disabled, it removes Recall from the device and deletes previously saved snapshots. Removing Recall requires a restart.
- **Turn off saving snapshots for Recall** (`DisableAIDataAnalysis`): set to Enabled, users can't save snapshots and previously saved snapshots are deleted. Set to Disabled, users get the choice.
- On Enterprise and Education editions, policies for maximum storage, maximum retention, and app and URI deny lists.

If you also want Copilot itself gone from Windows, see [Disable Copilot in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/disable-copilot-windows-11/).

## Can admins see Copilot memories or Recall snapshots?

For Copilot Memory, yes: saved and inferred memories can be found with eDiscovery and Microsoft Graph Explorer. For Recall, no: Microsoft states that IT admins and Microsoft can't access or view snapshots on end-user devices.

This flips the usual assumption. The feature that feels like surveillance keeps its data away from IT. The feature that feels harmless lives in the mailbox and is part of legal holds and searches.

## Which one is the bigger privacy risk?

Recall captures more. Copilot Memory is easier to reach.

Recall records whatever is on screen, including payroll sheets or patient data, until filters or policies stop it. That history stays on the device, protected by encryption and Windows Hello, but it is still a searchable record of everything that was on screen. Copilot Memory stores far less, but it sits in a central, searchable mailbox and can't be limited by retention policies.

My recommendation: keep Recall disabled on managed devices unless a team has a clear use case and you've configured deny lists and retention. Leave Copilot Memory on for most users, tell them about the "Memory updated" notice and the Saved memories pane, and turn it off with `disabledForGroup` for roles that handle regulated data. For labels, DLP and audit around Copilot in general, see [Microsoft Copilot privacy controls](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/).

## Sources

- https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-personalization-memory
- https://support.microsoft.com/en-US/Microsoft-365-Copilot/manage-copilot-memory-in-microsoft-365-copilot
- https://support.microsoft.com/topic/b3231eae-9e60-4b3c-ac58-81fddbe56279
- https://support.microsoft.com/topic/cba7b79a-c46f-4ca7-b46e-2fa22c563f90
- https://learn.microsoft.com/graph/control-enhanced-personalization-privacy
- https://learn.microsoft.com/en-us/graph/api/resources/enhancedpersonalizationsetting
- https://support.microsoft.com/windows/privacy-and-control-over-your-recall-experience-d404f672-7647-41e5-886c-a3c59680af15
- https://learn.microsoft.com/en-us/windows/client-management/manage-recall
