---
title: "What Is a Copilot+ PC? Requirements, Features and Who Needs One"
summary: "A Copilot+ PC is a Windows 11 PC with a 40+ TOPS NPU, 16 GB RAM and 256 GB storage. See the requirements, the AI features it adds and who needs one."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [copilot-plus-pc, windows-11, windows-recall, microsoft-pluton, windows-hello-for-business]
video: dU_V_49mztM
video_title: "Copilot+ PCs   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "A Copilot+ PC is a Windows 11 PC with a neural processing unit (NPU) that performs more than 40 trillion operations per second (TOPS)."
  - "Microsoft lists 16 GB DDR5/LPDDR5 memory and a 256 GB SSD/UFS drive as Copilot+ PC minimums, on top of the normal Windows 11 requirements."
  - "The processor must be on Microsoft's approved list. Qualifying families include Qualcomm Snapdragon X, Intel Core Ultra 200V and AMD Ryzen AI 300."
  - "Recall, Click to Do, improved Windows search, Cocreator, Restyle Image and Live Captions with translation are Copilot+ PC experiences."
  - "Recall is opt-in, stores encrypted snapshots on the device and does not share them with Microsoft or third parties."
  - "On managed devices, Recall is disabled and removed by default until an admin makes it available."
faq:
  - q: "Can I upgrade my current laptop to a Copilot+ PC?"
    a: "No. The 40+ TOPS NPU is part of the processor, so a software update or a Windows upgrade can't add it. You need a new device whose processor is on Microsoft's approved Copilot+ PC list."
  - q: "Do I need a Copilot+ PC to use Microsoft 365 Copilot?"
    a: "No. Microsoft 365 Copilot and the Copilot app run mainly in the cloud and work on ordinary Windows PCs. A Copilot+ PC adds on-device Windows experiences such as Recall and Click to Do, which are separate from the Microsoft 365 Copilot license."
  - q: "How do I check whether a laptop has an NPU?"
    a: "Open Task Manager and look at the Performance tab. On devices with an NPU, Microsoft says Task Manager shows NPU usage next to CPU, memory and GPU. An NPU alone is not enough, though. It must reach 40+ TOPS for Copilot+ PC features."
  - q: "Do all Copilot+ PC features work offline?"
    a: "Not all of them. Live Captions translation runs on the device, but Microsoft notes that Cocreator and Restyle Image need a Microsoft account and an internet connection. Some Click to Do actions also vary by region and language, and some require a subscription."
  - q: "Is Recall turned on automatically on a new Copilot+ PC?"
    a: "No. Each user has to opt in before Recall saves snapshots. On managed business devices, Recall is disabled and removed by default, and an admin must make it available before a user can opt in."
---

A Copilot+ PC is a Windows 11 PC with a neural processing unit (NPU) that performs more than 40 trillion operations per second (40+ TOPS), plus at least 16 GB of RAM and 256 GB of storage. Only devices that meet this bar get on-device AI experiences such as Recall, Click to Do and Live Captions with translation. Because the NPU is part of the processor, you can't turn an existing laptop into a Copilot+ PC with a software update.

## What is a Copilot+ PC exactly?

A Copilot+ PC is a hardware class, not an app or a license. Microsoft defines it as "a new class of Windows 11 hardware powered by a high-performance Neural Processing Unit (NPU)" that can run more than 40 TOPS.

The names cause most of the confusion. **Copilot** is the assistant you chat with, and it mostly runs in the cloud. A **Copilot+ PC** is the device underneath that runs certain AI work locally. You can use Copilot on ordinary Windows laptops, and you can own a Copilot+ PC and never open the Copilot app.

An **NPU** is a processor built for the repetitive math that AI models run on. The CPU handles general work, the GPU handles graphics, and the NPU handles AI tasks with low power draw. On devices with an NPU, Task Manager shows NPU usage next to the other processors.

## What are the Copilot+ PC requirements?

A Copilot+ PC needs an approved processor with a 40+ TOPS NPU, 16 GB of memory and 256 GB of storage. These requirements come on top of the normal Windows 11 minimums.

| Requirement | Copilot+ PC minimum | Source |
|---|---|---|
| Processor | On Microsoft's approved list, NPU with 40+ TOPS | Microsoft Support |
| Memory | 16 GB DDR5/LPDDR5 | Microsoft Support |
| Storage | 256 GB SSD/UFS or larger | Microsoft Support |
| Windows | Windows 11, version 24H2 or newer | microsoft.com |
| Security | TPM 2.0, Windows Hello, Microsoft Pluton | microsoft.com |

Qualifying processor families include Qualcomm Snapdragon X (such as Snapdragon X Elite), Intel Core Ultra 200V and AMD Ryzen AI 300. Microsoft keeps the approved list itself, so the family name alone is not a guarantee.

Recall has extra requirements beyond the Copilot+ PC minimums. Microsoft Learn lists a Copilot+ PC that meets the Secured-core standard, 8 logical processors, at least 50 GB of free space to enable it, Device Encryption or BitLocker, and Windows Hello Enhanced Sign-in Security with at least one biometric sign-in option.

## Which features need a Copilot+ PC?

Copilot+ PC features are Windows experiences that run on the NPU. Microsoft names these:

- **Recall:** a searchable, encrypted timeline of snapshots of what you saw on screen.
- **Click to Do:** actions on whatever is on screen, such as summarizing text or working with an image.
- **Improved Windows search:** find files and images by describing them in your own words.
- **Cocreator and Restyle Image:** image generation and restyling in Paint and Photos.
- **Live Captions with translation:** captions from more than 40 languages into English.
- **Windows Studio Effects:** camera and audio effects for calls.

Two limits are worth knowing before you buy. Microsoft says Cocreator and Restyle Image are optimized for English prompts and need a Microsoft account and an internet connection. Improved Windows search is optimized for English, Chinese (Simplified), French, German, Japanese and Spanish. Experiences also vary by device and market and arrive through updates, so two Copilot+ PCs can briefly differ.

## Copilot+ PC vs. AI PC: what is the difference?

"AI PC" is a marketing term with no fixed meaning. "Copilot+ PC" is a Microsoft category with a hard 40+ TOPS NPU requirement behind it.

| Aspect | Ordinary "AI PC" | Copilot+ PC |
|---|---|---|
| NPU | Optional, often below 40 TOPS | 40+ TOPS required |
| Recall, Click to Do, improved search | No | Yes |
| Copilot app and Microsoft 365 Copilot | Yes (cloud) | Yes (cloud) |
| Defined by | The PC maker | Microsoft's hardware requirements |

My rule of thumb: ignore the word "AI" on the box. Look for the Copilot+ PC label and check the processor against Microsoft's approved list. If a listing says "AI PC" and never mentions Copilot+, assume it won't get the headline features.

## Is Recall on a Copilot+ PC safe?

Recall is opt-in and keeps its data on the device. Microsoft states that "Recall does not share snapshots or associated data with Microsoft or third parties".

The protections, according to Microsoft Learn and Microsoft Support:

- Snapshots and the vector database are always encrypted, with keys protected by the TPM and tied to the user's Windows Hello identity.
- Sensitive information filtering is on by default and skips snapshots when potentially sensitive data is detected.
- Private browsing activity in supported browsers is filtered by default and not saved as snapshots.
- Users can filter apps and websites, delete snapshots, pause from the system tray icon, or remove Recall through **Turn Windows features on or off**.

For organizations the default is stricter: on managed devices, Recall is disabled and removed until an admin makes it available. The step-by-step controls are in [Turn off Copilot Memory and Windows Recall](https://www.m365.fm/community/u/mirko-p/blog/turn-off-copilot-memory-and-windows-recall/).

My recommendation: treat Recall as a separate decision from buying the hardware. Buying a Copilot+ PC doesn't switch Recall on.

## Who should buy a Copilot+ PC?

A Copilot+ PC pays off for people who use the on-device features every day: heavy multitaskers, people in multilingual calls and light creators. Everyone else can wait for the next normal replacement cycle.

Microsoft claims up to 22 hours of video playback or 15 hours of web browsing, and notes that battery life varies significantly by configuration and usage. These are vendor figures, not independent tests.

Before you buy, check three things:

1. The Copilot+ PC label and a qualifying processor.
2. Whether your critical apps run well on the chip. Snapdragon devices are Arm-based, so test line-of-business software first.
3. Whether you will really use Recall, Click to Do or Live Captions, or whether your current laptop already covers email, documents and a browser.

If your current device can't run Windows 11 at all, that is a different problem. See [Can't upgrade to Windows 11? Causes and fixes](https://www.m365.fm/community/u/mirko-p/blog/cant-upgrade-to-windows-11-fix/). If you want the Copilot app off on existing PCs, read [Disable Copilot in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/disable-copilot-windows-11/). More background is on the [Copilot+ PC entity page](https://www.m365.fm/entity/copilot-plus-pc/).

## Sources

- https://learn.microsoft.com/en-us/windows/ai/npu-devices/
- https://support.microsoft.com/en-us/topic/windows-next-generation-ai-device-hardware-requirements-35782169-6eab-4d63-a5c5-c498c3037364
- https://www.microsoft.com/en-us/windows/learning-center/copilot-plus-pcs-windows-pcs-differences
- https://microsoft.com/en-us/windows/copilot-plus-pcs
- https://www.microsoft.com/en-ca/windows/copilot-plus-pcs
- https://learn.microsoft.com/en-us/windows/client-management/manage-recall
- https://support.microsoft.com/windows/privacy-and-control-over-your-recall-experience-d404f672-7647-41e5-886c-a3c59680af15
