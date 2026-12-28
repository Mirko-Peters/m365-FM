---
title: "Teams transcript visible but no download button? Fixes"
summary: "Find the transcript in Teams Recap, check who can download a DOCX or VTT file and see what the organizer can change when the download button is missing."
status: approved
publish: false
author: mirko-p
date: 2026-12-28
render: v2
topics: [teams, onedrive]
faq:
  - q: "Can I download just the text in Word format?"
    a: "When the download menu is available, choose DOCX for a Word document. Choose VTT if you need timed captions for a compatible player."
  - q: "Can I recover a transcript from live captions alone?"
    a: "Teams does not save ordinary live captions as a transcript. Ask the organizer whether transcription was actually started and whether the transcript was retained."
  - q: "Does being a presenter guarantee a download?"
    a: "No. A presenter may be allowed to start transcription during a meeting. Downloading the saved transcript is a separate permission."
---

You need a quote from yesterday's project call. The text is readable in Teams, but the menu your colleague describes is missing. Before opening a support ticket, check whether you are looking at the same meeting, using the same organization and comparing people with the same role.

## Who can download the Teams transcript?

| Role in a regular scheduled meeting | Default experience after the meeting |
|---|---|
| Organizer or co-organizer | Can normally download the transcript. |
| Participant from the organizer's organization | Can usually read it in Recap. Download may require permission. |
| Participant from a different tenant | Does not receive automatic access to the saved transcript. |
| Anonymous participant | Has no automatic transcript access after the meeting. |

Meeting settings, file permissions and organizational policies can restrict access further. This table covers the standard case. Channel meetings use a different storage location for recordings.

## Find the DOCX or VTT option

1. Open **Chat** in Teams and choose the past meeting. For a recurring meeting, check the date of the occurrence.
2. Select **Recap**, then **Transcript**. Confirm that the text belongs to the session you need.
3. If **Download** appears, open the arrow next to it. Choose **DOCX** to review text in Word or **VTT** to keep timestamps.
4. Save the file in an approved workspace. Check the first and last speaker entries against the session before quoting anyone.

If there is no transcript at all, ask whether someone started transcription. A recording alone does not establish that a transcript is still available. See [how Teams transcription works](https://www.m365.fm/community/u/mirko-p/blog/how-to-turn-on-teams-meeting-transcription/).

## What the organizer can check

For a recorded, non-channel meeting, the organizer can open **OneDrive** in Teams, choose **My files**, then **Recordings**, and find the recording. Under **More actions**, open **Manage access**. Review the permission attached to the person or link, including any download restriction.

[Microsoft's transcript permission instructions](https://support.microsoft.com/teams/meetings/edit-or-delete-a-meeting-transcript-in-microsoft-teams) describe the options. Some depend on IT policy. For a channel recording, check the [channel's SharePoint storage and permissions](https://learn.microsoft.com/en-us/microsoftteams/tmr-meeting-recording-change) instead. For a transcript without a recording, begin in Recap.

## Ask for the access you actually need

Send the organizer a short message such as “For Tuesday's 10 am project meeting, I can read the transcript in Recap but cannot download it. I need to check two quotes for the approved minutes. Can you confirm whether I may download a DOCX or review the quotes with you?”

If downloading is restricted by policy, keep the review in Teams. Avoid pasting the entire conversation into an external transcription service. If you need a list of attendees, request the [attendance report](https://www.m365.fm/community/u/mirko-p/blog/teams-attendance-report-missing-checklist/) instead.

## Further listening

[Teams recording and governance](https://www.m365.fm/show/episodes/stop-trusting-basic-teams-recording-heres-why/) explains why teams should decide who needs access to a recording before the meeting starts.
