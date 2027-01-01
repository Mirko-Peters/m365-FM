---
title: "Teams Compliance Recording: What It Is and When You Need It"
summary: "Teams compliance recording captures calls and meetings automatically by admin policy. See how it differs from the Record button, plus APIs, limits and storage."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [teams, compliance, ediscovery, immutable-storage, azure-ai-speech, retention-policies]
video: 67RAx6KYFdA
video_title: "Microsoft Teams Compliance Gaps: Why Basic Recording Isn't Enough"
video_date: 2027-01-01
keypoints:
  - "Teams compliance recording is automatic, policy-based recording that the company owns and a third-party solution delivers."
  - "The Record button is convenience recording: a user starts it, and a regular meeting's file goes to the organizer's OneDrive."
  - "Microsoft supports compliance recording only with solutions from its listed, certified partners."
  - "By default, a user with the policy can't join a meeting if the required recording bot fails to join."
  - "A bot must call updateRecordingStatus and receive a success reply before it records or persists any media."
  - "Users who are subject to compliance recording can't use end-to-end encryption for Teams meetings or one-to-one calls."
faq:
  - q: "Which licenses are eligible for Teams compliance recording?"
    a: "Microsoft lists Microsoft 365 A3, A5, E3, E5, G3, G5, Business Premium and Business Standard, Office 365 A3, A5, E3 and E5, Teams Rooms Pro or Basic, and Teams Shared Device. One of these per user account is enough for eligibility. The partner's recording solution comes on top, so ask the vendor about its own terms."
  - q: "Do participants know that compliance recording is running?"
    a: "Yes, Teams enforces a participant notification. Teams clients show a visual notice, while SIP phones, audio conferencing and PSTN callers get an audio notice. Admins can turn off the audio notice for one-to-one PSTN calls by policy, so check your legal duties before you change that."
  - q: "Can an external participant's company record our meeting?"
    a: "Yes. If an external Teams user who is enabled for compliance recording joins your meeting, their organization records it regardless of your meeting recording setting. Organizers, co-organizers and presenters are notified and can remove that person if they don't want the recording."
  - q: "Does compliance recording cover Teams call queues?"
    a: "Yes, through a separate feature called Compliance Recording for Call Queues. It records inbound queue calls that agents answer without a policy on each agent, and conference mode must be enabled. Agents' outbound calls and calls outside the queue still need an assigned compliance recording policy."
  - q: "Which Teams calls can't be covered by compliance recording?"
    a: "Microsoft lists three unsupported scenarios: E911 emergency calls, users operating in Survivable Branch Appliance mode, and PSTN calls for users in India. The required Graph API also isn't available in the China cloud operated by 21Vianet. Document these exceptions before you promise full coverage to an auditor."
---

Teams compliance recording is the automatic, policy-based recording of calls, meetings and events through a third-party solution. An admin decides who is recorded, and the company owns the result. You need it when a rule says that certain conversations must be captured. Normal meeting recording, which Microsoft calls convenience recording, depends on a user who starts and manages it.

## How does Teams compliance recording differ from normal meeting recording?

The main difference is control: a user controls a convenience recording, while the organization controls a compliance recording. The table is based on [Microsoft's comparison](https://learn.microsoft.com/en-us/microsoftteams/teams-recording-policy).

| Property | Convenience recording | Compliance recording |
|---|---|---|
| Started by | Licensed user | Admin policy (system) |
| Solution | Built into Teams | Certified third-party partner |
| Access owner | Follows meeting storage and permissions | Admin or compliance officer |
| Storage | OneDrive or SharePoint | Depends on the partner solution |
| Participant notification | Enforced | Enforced |
| Participant consent feature | Supported | Not supported |

For the button itself, see [how to record a Teams meeting](https://www.m365.fm/community/u/mirko-p/blog/how-to-record-a-teams-meeting/). Purview Communication Compliance is a different tool: it [reviews communications against policies](https://www.m365.fm/community/u/mirko-p/blog/set-up-communication-compliance-policies-microsoft-purview/) and doesn't record calls.

### Which option do you need?

| Your requirement | Start with |
|---|---|
| Share a meeting with people who missed it | Convenience recording |
| Keep existing recordings for a set period | Add a Purview retention policy |
| Capture a regulated user's calls without relying on the user | Compliance recording |

My rule of thumb: if a missing recording would be a violation, don't depend on a button.

## Why is basic Teams meeting recording not enough for compliance?

Basic recording can't prove completeness: nothing is captured unless someone or a meeting setting starts it.

- **Expiration:** Microsoft says you [shouldn't rely on meeting expiration settings for legal protection](https://learn.microsoft.com/en-us/microsoftteams/manage-teams-recording-compliance), since users can change the date.
- **Deletion:** Users can delete recordings early unless a Purview retention policy prevents it.
- **Offboarding:** A deleted user's OneDrive is [retained for 30 days by default](https://learn.microsoft.com/en-us/onedrive/retention-and-deletion). Retention policies and eDiscovery holds override that.

Retention fixes the lifetime of a recording, not its absence.

## How does Teams compliance recording work?

You assign a compliance recording policy to the user, and Teams invites the partner's bot into that user's new calls and meetings. The bot records audio, video and video-based screen sharing.

The related video mentions custom-built bots, but Microsoft [supports only solutions from its listed, certified partners](https://learn.microsoft.com/en-us/microsoftteams/teams-recording-compliance) and may reject other support cases. The bot must also call `updateRecordingStatus` and get a success reply [before it persists any media](https://learn.microsoft.com/en-us/graph/api/call-updaterecordingstatus?view=graph-rest-1.0).

### What happens if the recording bot fails?

By default, the recorded user can't join or stay in the meeting, which continues for everyone else. A call is canceled. [Four settings](https://learn.microsoft.com/en-us/powershell/module/teams/new-csteamscompliancerecordingapplication?view=teams-ps) control this, and all of them default to True:

| Setting | Effect when True |
|---|---|
| `RequiredBeforeMeetingJoin` | User can't join if the bot fails to join |
| `RequiredDuringMeeting` | User is ejected if the bot drops |
| `RequiredBeforeCallEstablishment` | Call is canceled if the bot fails to join |
| `RequiredDuringCall` | Call is canceled if the bot drops |

False keeps people talking but allows unrecorded conversations. My recommendation: keep True for users with a strict recording duty. For resilience, Teams can either invite the same bot twice or pair it with a second application, but not both.

Microsoft tested the platform with up to 750 users per meeting. Recorded users [can't use end-to-end encryption](https://learn.microsoft.com/en-us/microsoftteams/teams-end-to-end-encryption).

## How do you set up Teams compliance recording?

You need a partner solution first, then a policy in Teams PowerShell. [Microsoft's setup guide](https://learn.microsoft.com/en-us/microsoftteams/teams-compliance-recording-setup) has six steps:

1. Get the application ID from your recording provider.
2. Create the application instance with `New-CsOnlineApplicationInstance`, then run `Sync-CsOnlineApplicationInstance`.
3. Create the policy with `New-CsTeamsComplianceRecordingPolicy -Enabled $true`. `Enabled` and `RecordReroutedCalls` [default to False](https://learn.microsoft.com/en-us/powershell/module/teams/new-csteamscompliancerecordingpolicy?view=teams-ps); set the latter to True to record forwarded or transferred calls.
4. Add the recording application with `Set-CsTeamsComplianceRecordingPolicy` and `New-CsTeamsComplianceRecordingApplication`, using the object ID from step 2 (not the application ID).
5. Assign the policy to a user with `Grant-CsTeamsComplianceRecordingPolicy`. Tenant and security group assignments also work.
6. Check the assignment with `Get-CsOnlineUser`.

## Which APIs can capture Teams communications for compliance?

Only the real-time media path captures a live call.

| API | What it does | Main limit |
|---|---|---|
| Real-time media with `updateRecordingStatus` | Gives a bot live audio and video | Requires the policy-based recording solution |
| `getAllRecordings`, `getAllTranscripts` | Fetch existing files after the meeting | `getAllRecordings` covers scheduled meetings by organizer, not channel meetings |
| Teams Export APIs | Export chats and channel messages | User-deleted messages are available for up to 21 days, or longer under a hold or retention policy |
| eDiscovery hold policy | Creates legal holds in a case | Sources are Exchange mailboxes and SharePoint sites |

The related video says a Graph legal hold also locks call metadata such as attendee roles. Microsoft Learn is narrower: [the hold policy](https://learn.microsoft.com/en-us/graph/api/resources/security-ediscoveryholdpolicy?view=graph-rest-1.0) covers content in mailboxes and SharePoint sites. My reading: a partner's vault needs its own hold. See [eDiscovery cases and holds](https://www.m365.fm/community/u/mirko-p/blog/what-is-ediscovery-in-microsoft-purview-cases-holds-export/).

### Can you rely on the transcripts?

Treat the recording as the evidence and the transcript as the search aid. If your partner uses [Azure Speech in Foundry Tools](https://www.m365.fm/entity/azure-ai-speech/), a [phrase list](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/improve-accuracy-phrase-list) makes names and technical terms more likely to be recognized, without training.

## How do you store compliance recordings with chain of custody?

Store the original in write-once storage, restrict access, and log every step. Chain of custody means you can show how evidence was acquired, preserved and accessed.

1. **Make it immutable.** Azure Blob Storage offers [time-based retention and legal holds](https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview) in a write once, read many (WORM) state.
2. **Lock the policy.** A time-based policy must be locked to be compliant with SEC Rule 17a-4(f). You can then extend the period (up to five times for a container-level policy), but not shorten it.
3. **Record a hash at capture.** Compare it at export to show the file is unchanged.
4. **Separate duties.** Limit who can change access rights.
5. **Keep the logs.** Retain access and export logs for as long as the recordings.

Immutable storage can't show that every call arrived, so reconcile call records with recordings regularly.

## What should you check before choosing a compliance recording solution?

Ask your legal team which people, calls and retention periods are in scope. Ask the partner where recordings are stored, who holds the encryption keys, how failed bot joins are reported, and how holds and exports work. Pilot a PSTN call, an external meeting and a bot failure.

## Sources

- [Introduction to Teams recording](https://learn.microsoft.com/en-us/microsoftteams/teams-recording-policy)
- [Third-party compliance recording for Teams](https://learn.microsoft.com/en-us/microsoftteams/teams-recording-compliance)
- [Set up compliance recording in Teams](https://learn.microsoft.com/en-us/microsoftteams/teams-compliance-recording-setup)
- [Manage Teams recording policies for meetings and events](https://learn.microsoft.com/en-us/microsoftteams/meeting-recording)
- [Manage compliance for Teams recordings](https://learn.microsoft.com/en-us/microsoftteams/manage-teams-recording-compliance)
- [Recording storage and permissions](https://learn.microsoft.com/en-us/microsoftteams/tmr-meeting-recording-change)
- [OneDrive retention and deletion](https://learn.microsoft.com/en-us/onedrive/retention-and-deletion)
- [New-CsTeamsComplianceRecordingPolicy](https://learn.microsoft.com/en-us/powershell/module/teams/new-csteamscompliancerecordingpolicy?view=teams-ps)
- [New-CsTeamsComplianceRecordingApplication](https://learn.microsoft.com/en-us/powershell/module/teams/new-csteamscompliancerecordingapplication?view=teams-ps)
- [Graph: updateRecordingStatus](https://learn.microsoft.com/en-us/graph/api/call-updaterecordingstatus?view=graph-rest-1.0)
- [Graph: getAllRecordings](https://learn.microsoft.com/en-us/graph/api/onlinemeeting-getallrecordings?view=graph-rest-1.0)
- [Graph: ediscoveryHoldPolicy](https://learn.microsoft.com/en-us/graph/api/resources/security-ediscoveryholdpolicy?view=graph-rest-1.0)
- [Teams Export APIs](https://learn.microsoft.com/en-us/microsoftteams/export-teams-content)
- [End-to-end encryption in Teams](https://learn.microsoft.com/en-us/microsoftteams/teams-end-to-end-encryption)
- [Phrase lists](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/improve-accuracy-phrase-list)
- [Immutable storage for Azure Blob Storage](https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview)
- [Azure Architecture Center: Forensics chain of custody](https://learn.microsoft.com/en-us/azure/architecture/example-scenario/forensics/)
