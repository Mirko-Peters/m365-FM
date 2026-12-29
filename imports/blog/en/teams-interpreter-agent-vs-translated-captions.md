---
title: "Teams Interpreter agent vs translated captions: which to use?"
summary: "The Teams Interpreter agent speaks the translation; captions show it as text. Compare licenses, languages and limits, and see when to book a human interpreter."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [teams, teams-premium, copilot, copilot-credits, teams-meeting-transcription, human-in-the-loop]
video: 7wqak0YSQUw
video_title: "Why Translation Isn't Enough Solving Cultural Nuance in 2026 Meetings"
video_date: 2026-12-05
keypoints:
  - "The Teams Interpreter agent translates speech into speech; live translated captions translate speech into on-screen text."
  - "In simultaneous mode, every listener needs a Microsoft Copilot license, which includes 20 hours of interpretation per month."
  - "In consecutive mode, only the organizer needs a Copilot license, but usage is billed in Copilot Credits."
  - "If the organizer has Teams Premium or Copilot, all participants in a regular meeting can use translated captions."
  - "Guests and anonymous participants can't use Interpreter in simultaneous mode; consecutive mode plays the interpretation to all participants."
  - "Teams also supports human interpreters, with up to 16 language pairs in one meeting."
  - "Meeting recordings contain the original audio only, with neither AI nor human interpretation."
faq:
  - q: "Does the Interpreter agent work in Teams webinars and town halls?"
    a: "No. Microsoft lists webinars and town halls as unsupported for Interpreter. Microsoft's pages disagree on whether webinars support human language interpretation, so test it first. For town halls, organizers can preselect caption languages: six by default, or ten with Teams Premium."
  - q: "Can Interpreter imitate my voice?"
    a: "Yes, in simultaneous mode. Voice simulation makes the translated speech sound like the speaker, or listeners can choose an automated voice. Microsoft says voice samples and biometric data are never stored. Admins can hide the option by setting VoiceSimulationInInterpreter to VoiceSimulationDisabled."
  - q: "Can I use Interpreter on a phone call?"
    a: "Only on one-to-one Teams-to-Teams calls, and only in simultaneous mode. Calls to or from the public telephone network (PSTN) aren't supported."
  - q: "What happens after the 20 hours of interpretation are used up?"
    a: "Microsoft says access beyond 20 hours per user per month is subject to available capacity. The documentation doesn't promise a fixed amount of extra time, so don't plan critical meetings around it. The allowance covers simultaneous mode; consecutive mode is billed separately."
  - q: "Can I get a translated transcript after the meeting?"
    a: "Interpreter's translated transcript is available only during the meeting; after that, the transcript shows the original language. If an admin has enabled transcript translation, the transcription owner can translate the transcript afterward, and the result appears on the Recap page."
---

Use the Teams Interpreter agent when participants need to hear the translation and speak in their own languages. Use live translated captions when they only need to follow along in text. In simultaneous mode, Interpreter needs a Copilot license per listener; for captions, one licensed organizer covers everyone. For negotiations or legal topics, book a human interpreter.

## What is the Interpreter agent in Teams?

Interpreter is an AI speech-to-speech translator for Microsoft Teams meetings and one-to-one calls. It has two modes, and they differ in who hears the translation, who needs a license and how usage is billed.

- **Simultaneous** mode translates while people speak. Each listener turns it on individually and picks a language. Microsoft positions it for larger meetings, with up to 1,000 participants.
- **Consecutive** mode translates after each speaker finishes, and everyone hears the result. It handles two spoken languages at a time and up to 50 participants, ideally 10 to 15. Only the organizer can turn it on, from Teams desktop.

## Teams Interpreter agent vs live translated captions: what is the difference?

The Interpreter agent plays translated speech as audio, while live translated captions show the translation as on-screen text. Captions are easier to license and cover more languages; Interpreter lets people listen instead of read. Teams also has a third option, called language interpretation, in which people do the interpreting.

| Criterion | Interpreter, simultaneous | Interpreter, consecutive | Live translated captions | Human interpreters |
|---|---|---|---|---|
| Output | Audio for each listener who turns it on | Audio for the whole meeting | On-screen text | Audio channel per language |
| License | Copilot for each listener | Copilot for the organizer, plus Copilot Credits billing | Teams Premium or Copilot; the organizer's license covers everyone | No add-on license listed by Microsoft; you hire the interpreters |
| Languages | 9 (listed below) | Two per meeting, from the same list | About 30 translation languages | Up to 16 language pairs |
| Guests | No | All participants hear it; guests aren't mentioned by name, so test first | All participants, if the organizer is licensed | Not restricted in Microsoft's guide |
| Webinars | No | No | Check your event setup | Microsoft's pages disagree; test first |

The nine Interpreter languages that both Microsoft pages list are Chinese (Mandarin), English, French, German, Italian, Japanese, Korean, Portuguese and Spanish. The support article also lists Taiwanese, which the admin documentation doesn't. Test that language before you promise it to anyone.

For caption settings and policies, see [Teams live captions: languages and policies](https://www.m365.fm/community/u/mirko-p/blog/teams-live-captions-turn-on-languages-and-policies/).

## Which should you use: Interpreter, captions or a human interpreter?

Choose captions for following along, Interpreter for taking part, and a human interpreter when a misunderstanding would cost more than the interpreter does. My rule of thumb:

| Meeting | My recommendation |
|---|---|
| Internal update or training | Translated captions |
| Project meeting with licensed colleagues who speak different languages | Interpreter, simultaneous |
| Bilingual working session with 10 to 15 people | Interpreter, consecutive |
| Contract negotiation, HR or legal topic | Human interpreter |
| Webinar for several language groups | Human interpreters, after a test in your tenant |

## What license do you need for the Teams Interpreter agent?

Simultaneous mode requires a Microsoft Copilot license for every person who listens through Interpreter, on top of an eligible Microsoft 365 and Teams license. Don't rely on Teams Premium alone: Microsoft's feature comparison lists "Premium or Microsoft Copilot" for Interpreter, but both the admin and support pages require Copilot.

Three details matter for planning:

1. **Hours are limited.** Each Copilot license includes 20 hours of simultaneous interpretation per user per month.
2. **Consecutive mode has a meter.** The organizer needs a Copilot license and an active usage-based billing policy for [Copilot Credits](https://www.m365.fm/entity/copilot-credits/). It then serves all participants, licensed or not.
3. **Rooms are licensed differently.** Teams Rooms devices need Teams Rooms Pro instead of Copilot. Teams Rooms on Android isn't supported.

In simultaneous mode, people from other organizations can use Interpreter if they join with a verified Microsoft 365 account that has a valid Copilot license. Guests and anonymous participants can't. In consecutive mode, all participants hear the interpretation without their own license. For a meeting with customers, I would still default to captions and test consecutive mode with a guest account first.

Human interpretation is different: Microsoft's feature comparison shows it as a standard meeting feature, with no Teams Premium or Copilot label.

## How do you turn on Interpreter in a Teams meeting?

Schedule the meeting in advance, because Microsoft says Interpreter isn't supported in ad-hoc meetings. Then:

1. In the meeting, select **More actions** > **Interpreter**.
2. Choose simultaneous or consecutive mode.
3. Set the languages and select **Turn on**.

In a one-to-one call, the path is **More actions** > **Language and speech** > **Turn on Interpreter for me**.

If the option is missing, check the license first and the policy second. Interpreter is enabled by default, and Microsoft documents PowerShell for managing it:

```powershell
Set-CsTeamsMeetingPolicy -Identity <policy name> -AIInterpreter Enabled
Set-CsTeamsCallingPolicy -Identity <policy name> -AIInterpreter Enabled
```

The first command covers both meeting modes; the second covers one-to-one calls. Replace `Enabled` with `Disabled` to block it.

## What are the limits of AI interpretation in Teams?

Microsoft doesn't guarantee accuracy. Its support article warns that names, genders and technical terms may be translated incorrectly, and that Interpreter isn't optimized for rapid exchanges, interruptions or overlapping speech.

The record is limited too. Recordings contain only the original audio, so nobody can replay what a listener actually heard. If a dispute about wording is possible, turn on [transcription](https://www.m365.fm/community/u/mirko-p/blog/how-to-turn-on-teams-meeting-transcription/) and confirm decisions in writing.

The biggest limit isn't technical. A correct translation can still hide the intent. "That may be difficult for us this quarter" could be a scheduling note or a polite no.

## How do you set up human interpreters in a Teams meeting?

Before the meeting, open the meeting options, go to **Roles** and turn on **Enable language interpretation**. Then select the interpreters and their languages. External or guest interpreters have to be designated during the meeting.

Plan around these restrictions: interpreters must use Teams desktop and can't be the organizer or a co-organizer. Attendees can't use the feature in Teams for web. The feature also doesn't work in breakout rooms or end-to-end encrypted meetings. Captions cover only the main speaker, not the interpreter.

## How do you avoid misunderstandings in multilingual Teams meetings?

Reduce what the translation has to handle, then check what was agreed. Microsoft recommends short sentences, one language at a time, raised hands and a pause until the interpretation is finished.

I would add a short review after every important meeting. Look in the transcript or [Copilot recap](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-teams-meetings-notes-summaries-recap-setup/) for:

- tasks without an owner or a date
- decisions without a named approver
- repeated phrases such as "let's revisit this" or "we need to align internally"

None of these proves disagreement, but they are a reason to ask. Send one short message that tests the meaning: "Is Anna the final approver for the timeline?"

## Sources

- [Manage Interpreter agent for your organization (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/interpreter-agent-teams)
- [Interpreter in Microsoft Teams meetings and calls (Microsoft Support)](https://support.microsoft.com/en-us/teams/copilot/interpreter-in-microsoft-teams-meetings-and-calls)
- [Use live captions in Microsoft Teams meetings (Microsoft Support)](https://support.microsoft.com/en-us/office/use-live-captions-in-microsoft-teams-meetings-4be2d304-f675-4b57-8347-cbd000a21260)
- [Multilingual speech recognition in Microsoft Teams (Microsoft Support)](https://support.microsoft.com/en-us/topic/650cb6d2-8a33-40e7-840d-36bb90216aa4)
- [Use language interpretation in Microsoft Teams meetings (Microsoft Support)](https://support.microsoft.com/en-us/teams/meetings/use-language-interpretation-in-microsoft-teams-meetings)
- [Meetings and events feature comparison (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/meetings-events-feature-comparison)
