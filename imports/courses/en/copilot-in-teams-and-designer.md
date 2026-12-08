# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot in Teams: Meetings, Chats and Branded Visuals (52 characters) |
| Meta description | How to use Copilot in Teams meetings, chats and group chats: policies, prompts, Facilitator, licenses and branded visuals with Create instead of Designer. (154 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-in-teams-and-designer/ |
| Main keyword | Copilot in Teams |
| Search intent | Practical how-to: "How do I use Copilot in Teams meetings and chats, what do I need, and what can it see?" Secondary: how to make on-brand visuals with Copilot at work (Designer vs Create). Audience: Teams users who just got Copilot, meeting organizers, team leads and the admins who set meeting policies |
| Secondary keywords | Copilot in Teams meetings, Copilot meeting summary, Copilot without transcript, Only during the meeting, Teams meeting policy Copilot, Facilitator Teams, Copilot in Teams chat, Copilot group chat, intelligent recap, Microsoft Designer brand kit, Copilot Create brand kit |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4587 (`wc -w`, H1 to end of conclusion, after Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026, for "Copilot in Teams", "Copilot in Teams meetings" and "use Copilot in Microsoft Teams" (web search, US results). The top results are almost all Microsoft pages, plus a few vendor blogs.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| support.microsoft.com "Catch up on meetings with Microsoft Copilot in Teams" | 1,500 | official steps for organizers and attendees, late-join catch-up, Recap tab, export rules | no admin view, no chat or group chat rules, no decision help for sensitive meetings |
| learn.microsoft.com "Manage Microsoft 365 Copilot in Teams meetings and events" | 1,300 | policy values, PowerShell values, transcription interplay, Purview note | admin only; no user guidance, no prompts |
| support.microsoft.com "Use Copilot in Teams chats and channels" and "Copilot in Teams group chats" | 800 each | steps, limits (30 days, 1,000 characters), sharing preview | split over two pages, no comparison with meetings |
| hp.com "Using Copilot in Microsoft Teams" (June 2026) | 1,800 | readable overview of meetings, chats, drafting, FAQ | no admin policy, no license detail, no group chat visibility rules, no sources, hardware promotion |
| Microsoft Learn training modules on Teams meetings | short units | prompt ideas for decisions and action items | no policy matrix, no limits |

**Gaps this article fills:** one page that connects the admin policy, the organizer option and the user's prompts; a clear decision for sensitive meetings ("Only during the meeting" vs Off); private Copilot vs Facilitator side by side; chat, channel and group chat rules in one table; and the visual part that no Teams guide covers: why Microsoft Designer is a personal-account tool as of December 2026 and how Create with official brand kits replaces it at work. Every product claim links to a Microsoft page opened on December 4, 2026.

---

# Copilot in Teams: Meetings, Chats and Branded Visuals

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Copilot in Teams meetings and chats needs a Microsoft 365 Copilot license for each user who prompts it. In a meeting, select **Copilot** in the meeting controls and ask for a summary, open questions or action items; what works depends on your admin's meeting policy and the organizer's "Allow Copilot and Facilitator" option. In chats and channels, select **Open Copilot** in the upper-right corner. For work visuals, use **Create** in the Microsoft Copilot app with your organization's brand kit, because Microsoft Designer is licensed for personal use [1][2][4][6][9].

> **Key takeaways**
> - Only users with a Copilot license can prompt Copilot in meetings and chats. Colleagues without one can read answers others share in a group chat and can see Facilitator notes [1][3][5].
> - Four admin policy values decide whether Copilot needs a saved transcript. The default, "On with saved transcript required", lets Copilot work only when the meeting is transcribed [1].
> - "Only during the meeting" runs Copilot on speech-to-text data that is not saved after the meeting. Use it for sensitive meetings, and remember that Purview may still keep prompts and responses [1].
> - Private Copilot answers only you. Facilitator writes notes that all internal participants see [2][3].
> - In a group chat, Copilot shows its answer to everyone only when everyone can open the sources. Otherwise you get a private preview to approve or reject [5].
> - As of December 2026, branded work visuals come from Create with official brand kits managed by brand managers, not from a personal Designer account [6][8][9].

> **About this unit:** This is unit 5 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The unit covers Copilot in Teams meetings, chats and channels, and visual content with Designer and Create. The previous unit is [Work smarter with Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/work-smarter-with-copilot/). The next unit is [Copilot Pages and Notebooks](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-pages-and-notebooks/).

## What Copilot in Teams does, and who needs a license

Copilot shows up in four places in Teams, each with its own rules. Mixing them up causes most "Copilot doesn't work for me" tickets.

| Place | What Copilot does | Who can use it | What it reads |
|---|---|---|---|
| Meeting (private Copilot) | Summarizes the discussion, names speakers, suggests action items, answers questions during or after the meeting [2] | Licensed users only; prompts are private to the person asking [1][2] | Transcript, or temporary speech-to-text data, plus the meeting chat [1][2] |
| Meeting (Facilitator) | Writes live notes, summarizes decisions and open questions, answers questions in the chat, tracks agenda and timers [3] | A licensed user must turn it on; unlicensed participants can view the notes [3] | Transcript and meeting chat [3] |
| Chat and channel (private Copilot) | Catches you up on main points, action items and decisions without scrolling [4] | Licensed users [5] | The thread, by default the last 30 days [4] |
| Group chat (Copilot as a member) | Answers questions for the whole chat [5] | Licensed users can add and ask; everyone can read shared answers [5] | Files and chats the person asking can access, and the web if the admin allows it [5] |

As of December 2026, Microsoft's admin page lists "an add-on Microsoft Copilot license for intended users" as the requirement for Copilot in meetings [1]. If you are not sure which Copilot you have, [unit 1 of the course](https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/) has a two-minute test.

Intelligent recap is a separate feature. It is part of Teams Premium, and Microsoft says it is "also available as part of the Microsoft Copilot license" [2]. The Recap tab of a meeting shows the same Copilot conversation history as the meeting chat [2].

## Step 1 for admins: choose the meeting policy

The first video of this unit makes one point well: Copilot in Teams only helps when it is set up on purpose. Licenses, up-to-date clients, transcription and a small pilot group come before any rollout. That advice still holds as of December 2026. The video also mentions handing tasks to Planner and Power BI and quotes time-loss figures such as "one and a half workdays per week". Current Microsoft pages for Copilot in meetings document neither, so this article leaves them out.

In the Teams admin center, go to **Meetings** > **Meeting policies**, open a policy, find the **Copilot** setting in the **Recording & transcription** section, choose a value and select **Save** [1].

| Teams admin center value | PowerShell value | Organizer's default | Can the organizer change it? |
|---|---|---|---|
| On with saved transcript required (default) | EnabledWithTranscript | During and after the meeting | No, the option is enforced |
| On with transcript saved by default | EnabledWithTranscriptDefaultOn | During and after the meeting | Yes, to "Only during the meeting" or Off |
| On | Enabled | Only during the meeting | Yes, to "During and after the meeting" or Off |
| Off | Disabled | Off | Yes, to "Only during the meeting" or "During and after the meeting" |

Source: [1]. In PowerShell the setting is the `-Copilot` parameter of `Set-CsTeamsMeetingPolicy`, for example `Set-CsTeamsMeetingPolicy -Identity <policy name> -Copilot EnabledWithTranscriptDefaultOn` [1].

Two details trip up many admins:

- **The default needs a transcript.** With "On with saved transcript required", licensed users can't interact with Copilot unless someone with permission to transcribe turns transcription on [1]. If your transcription policy is off, Copilot looks broken.
- **Off is not the same as "no Copilot".** With the policy value Off, the organizer can still switch Copilot on for a meeting [1]. Off is a default, not a ban.

Further limits from the same page [1]:

- Copilot is not available in end-to-end encrypted meetings.
- It applies to meetings and events with up to 1,000 attendees.
- In events optimized for large audiences, only organizers, co-organizers and presenters can use Copilot during the event.
- Depending on your Microsoft Purview retention policies, prompts and responses during meetings might be retained for compliance, "even if recording and transcription are turned off."

**A practical policy plan (our recommendation):** keep the default for most users, so Copilot and the transcript go together and everyone sees the transcription notice. Create a second policy with "On with transcript saved by default" for teams that need flexibility, such as HR, legal or works councils, so organizers can pick "Only during the meeting" for sensitive meetings. Write down which group gets which policy. Agree on this with your works council or privacy officer before broad rollout. How to turn on transcription itself is covered in our post [How to Turn On and Use Teams Meeting Transcription](https://www.m365.fm/community/u/mirko-p/blog/how-to-turn-on-teams-meeting-transcription/).

## Step 2 for organizers: set "Allow Copilot and Facilitator"

When you schedule a meeting, open the meeting options and find **Copilot and other AI**. The setting is called **Allow Copilot and Facilitator** [2]. You get up to three choices, depending on the admin policy:

| Organizer option | What happens | Use it when |
|---|---|---|
| During and after the meeting | Copilot starts when transcription begins. Stopping transcription also stops Copilot [2] | Normal project and team meetings where a transcript is fine |
| Only during the meeting | Copilot uses speech-to-text and works only during the meeting, plus any parts that were transcribed [2] | Sensitive meetings where nobody wants a saved transcript |
| Off | Copilot, recording and transcription are disabled [2] | Meetings where no AI and no recording are agreed |

Three facts help here:

- "Transcription isn't required for turning on Copilot in a meeting" [2]. It is required to ask about the spoken content after the meeting or to see the Copilot history later [2].
- With "Only during the meeting", Copilot asks you to choose the spoken language when you open it [2].
- Copilot does not work in meetings hosted outside your organization [2]. If a partner hosts, use your own notes.

Tell people at the start which Copilot mode is on.

## Step 3 for everyone: use Copilot during and after the meeting

**During the meeting:**

1. Select **Copilot** in the meeting controls. This opens your private chat with Copilot [2].
2. Select **View prompts** for suggestions, or type your own [2].
3. In the Teams desktop app you can pop the pane out with "Open private Copilot in new window" [2].
4. If you join more than five minutes late and Copilot is active, Teams offers a catch-up. Select **Open Copilot** [2].

**After the meeting:**

1. Open the meeting chat and select **Open Copilot** in the upper-right corner, or go to the **Recap** tab [2].
2. Ask your questions. Answers in the meeting chat use the chat and the transcript and cite their sources [2].
3. Responses longer than 1,300 characters can be opened in Word, and table responses can be opened in Excel [2].

Export is blocked when a sensitivity label restricts exporting or when the organizer turned off copying and forwarding of meeting chat, live captions and transcripts [2]. In a recurring meeting series, the earlier Copilot conversation history is no longer available once a later meeting in the series is transcribed [2]. If the transcript is deleted, Copilot becomes unavailable for that meeting and its history is removed [2]. So copy what matters into a durable place soon after the meeting. [Unit 6](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-pages-and-notebooks/) shows how a Page keeps a result.

### Meeting prompts that work

Microsoft's own examples include "Where do we disagree on this topic?" and "Create a table with the ideas discussed and their pros and cons" [2]. These prompts cover the rest of a typical meeting:

| Moment | Prompt |
|---|---|
| You joined late | "Summarize the last 10 minutes in five bullets. What was decided?" |
| Before a decision | "List the options we discussed, with the arguments for and against each." |
| Open points | "What questions have not been answered yet? Who raised them?" |
| End of meeting | "List action items with owner and due date. Mark items with no owner." |
| Follow-up email | "Draft a recap for people who missed the meeting: decisions, open questions, next steps. Max 150 words." |
| Check yourself | "Did anyone ask me for something? Quote the part of the transcript." |

The four-element structure behind these prompts (goal, context, sources, expectations) is explained in [unit 3, Copilot prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/). For more ready-to-use meeting prompts, see our post [Copilot Prompts for Outlook and Teams Meetings](https://www.m365.fm/community/u/mirko-p/blog/copilot-prompts-for-outlook-and-teams-meetings/).

Ask for names only where your team expects it; a who-said-what recap can feel like monitoring.

## Private Copilot or Facilitator?

Facilitator is controlled by the same "Allow Copilot and Facilitator" option [2]. It is the shared, visible side of AI in a meeting.

| | Private Copilot | Facilitator |
|---|---|---|
| Who sees the output | Only the person asking [1] | Any participant except external participants sees real-time updates in Chat and Notes [3] |
| Who can start it | Any licensed participant [1] | Organizers or presenters on Teams web or desktop; a Copilot license is required to add or turn it on [3] |
| Where results live | Your Copilot conversation, meeting chat and Recap [2] | A Loop page with notes that any participant can edit; after the meeting under **Recap** > **Notes** [3] |
| Meeting types | Meetings and events up to 1,000 attendees [1] | Only scheduled meetings, not channel meetings, instant meetings or Teams calls [3] |
| Extras | Prompts during and after | Agenda tracking, timers, chat Q&A, Word documents; task management, PowerPoint decks and verbal phishing monitoring are in public preview as of December 2026 [3] |

To turn Facilitator on when scheduling: **Calendar** > **New** > turn on Teams meeting > **Options** > **Copilot and other AI**, set "Allow Copilot and Facilitator" to "Only during the meeting" or "During and after the meeting", turn on **Facilitator**, then **Apply** [3]. During a meeting: **More actions** > **Turn on Facilitator** [3].

If the invite or notes carry a sensitivity label that requires encryption, Facilitator can't read the agenda from them [3]. Its notes start a few minutes into the meeting, based on the transcript [3].

**Rule of thumb:** use private Copilot when you want your own catch-up. Use Facilitator when the team should agree on one set of notes. Our post [Copilot in Teams Meetings: Notes, Summaries and Recap Setup](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-teams-meetings-notes-summaries-recap-setup/) goes deeper into the recap side.

## Copilot in Teams chats and channels

Long chats are where Copilot saves the most time for many people. The steps [4]:

- **Chat:** go to **Chat**, select a chat, select **Open Copilot** in the upper-right corner, then pick a suggested prompt or type your own.
- **Channel:** select a channel, expand the replies of a post, select **Open Copilot** in the upper-right corner of the channel view.
- **Channel thread summary:** select **More actions** > **Summarize thread**, or open the thread and select **Summarize thread** at the bottom.

Limits that save frustration, as of December 2026 [4]:

- Copilot uses "a 30-day history as the default time frame unless you specify otherwise." Add a time frame like "since September 1" to your prompt.
- A thread needs "at least 1000 characters of text" before you can generate a thread summary.
- Copilot can't summarize images, Loop components or files shared in the chat thread.
- If your time frame is too long for one answer, select **Generate next response** to see the rest.

Microsoft suggests prompts like "Summarize what I've missed" and "What were the key takeaways from last month?" [4]. In project chats, also try "What did [name] commit to in this chat?"

## Copilot as a member of a group chat

You can also make Copilot a member of a group chat. Select **Add agents and bots** at the top of the chat and choose Copilot, or @mention Copilot [5]. As of December 2026 Microsoft lists Copilot in Teams group chats as part of a public preview that "might undergo further changes" [5].

The visibility rule is the most important thing to understand [5]:

- If Copilot uses the web, or sources every member can access, the full answer goes to everyone automatically.
- If Copilot uses sources that not all members can open, the person who asked gets a preview "visible only to them," with **Approve** and **Reject**.
- Approve shares the answer with everyone. Reject sends the others a note that a response "could not be shared at this time."

Read the preview before you approve. Otherwise a sentence from a confidential file can land in a chat with twenty people.

More rules from the same page [5]:

| Question | Answer as of December 2026 |
|---|---|
| Who can add Copilot or ask it? | Only users with a Copilot license |
| Can unlicensed members use it? | They can read shared answers, but can't @mention Copilot |
| Where is it disabled? | Meeting chats and chats with yourself |
| What does it read? | Documents the asker can access, including files shared in the chat or in connected SharePoint sites, chat and channel history the asker can access, and web search if admins enabled it |
| How do I remove it? | **Add people, agents, and bots** > select the X next to Copilot |
| What can't it do? | Text-to-image generation is not supported |

## Branded visuals: Designer or Create?

The second video of this unit shows Microsoft Designer applying a brand kit, cutting revision loops and working inside SharePoint, OneDrive and Teams. As of December 2026, that picture needs a correction for work accounts. Microsoft's Designer FAQ documents neither a brand kit that "learns" from approved revisions nor co-editing in SharePoint or Teams.

**Microsoft Designer** is "licensed for personal, non-commercial use with your Microsoft account," and its FAQ says only one brand kit can be saved at a time [9]. That makes it a tool for your own projects, not for company material.

**Create in the Microsoft Copilot app** is the work tool. Open Copilot, select **Apps and more** in the upper-left corner, then **Create** [6]. Brand kits appear in the **Poster**, **Banner**, **Infographic** and **Image** tabs [7]. A brand kit can hold PowerPoint templates, logos with variations, colors with exact values such as hex codes, fonts, images and icons, and a brand voice for tone and terminology [6]. The feature requires a Microsoft Copilot Premium license [6].

There are two kinds of brand kit [6]:

| | User brand kit | Official brand kit |
|---|---|---|
| Owner | The person who created it | The organization |
| Where it appears | **User** tab | **Official** tab |
| Who edits it | The creator and editors they share it with | Only designated brand managers |
| Approval | None | Marked as approved with **Make Official** |

Brand kits are also available in PowerPoint: open the Copilot pane, select **+**, choose **Select brand**, pick the kit and enter your prompt [6].

### Admin setup for brand kits

Two independent policies control brand kits [8]:

- **Restrict brand kit creation** decides who can create and edit personal brand kits.
- **Elevated role for Brand Managers** decides who can publish, edit and manage official kits.

To set the brand manager role: create a mail-enabled security group for brand managers in the Microsoft 365 admin center. Then go to the Microsoft 365 Apps admin center (config.office.com) > **Customization** > **Policy Management**, select or create a tenant-level policy, search for **Brand Manager**, set **Elevated role for Brand Managers** to **Enabled** and enter the group's email address [8]. Changes can take up to 24 hours [8]. A brand manager also needs to be allowed to create brand kits under the creation policy, or they can't create or edit kits at all [8].

### A safe workflow for work visuals (our recommendation)

1. Start from the official brand kit, never from a personal one.
2. Describe the audience and the one message: "Poster for the cafeteria: new bike-to-work program, sign-up by March 15, friendly tone."
3. Generate several options and pick one.
4. Read every word in the image. Microsoft's Designer FAQ warns that generated text "may not be in the requested language or may have spelling errors" [9]; check Create output the same way.
5. Let marketing or communications approve anything that leaves the team.

AI images from Designer carry content credentials in their metadata, based on the C2PA standard [9]. Do not remove them.

The Designer video also spends several minutes on Microsoft Fabric Dataflows Gen2. That part is about data preparation, not visual design. [Unit 10, business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/), covers Fabric in the course.

## Worked example 1: a sensitive HR meeting

**Situation.** An HR lead meets with a manager about a difficult staffing decision. Nobody wants a saved transcript. The HR lead still wants help keeping track of agreed next steps.

**Setup.** The HR team has the policy "On with transcript saved by default" [1]. When scheduling, the HR lead opens **Copilot and other AI** and sets "Allow Copilot and Facilitator" to **Only during the meeting**. Facilitator stays off, because its notes would be visible to all participants [3].

**During the meeting.** At the start, the HR lead says: "I'm using Copilot during this meeting only. Nothing is transcribed or saved as a transcript." Near the end she asks privately: "List the next steps we agreed on, with owner and date. No names other than ours." She copies the list into her own protected notes before the meeting ends, because after the meeting there is no transcript for Copilot to use [2].

**What to remember.** Purview retention may still keep prompts and responses [1]. Write prompts you would be comfortable putting in an email.

## Worked example 2: a project kickoff, from meeting to poster

**Situation.** A facilities team kicks off a new office opening. Twelve people join, two of them without a Copilot license.

**Meeting.** The organizer uses "During and after the meeting" and turns on Facilitator. Facilitator writes shared notes on a Loop page that everyone can edit, including the two unlicensed colleagues [3]. After the meeting, the project lead asks in the meeting chat: "Create a table of action items with owner and due date." Copilot answers with a table, which she opens in Excel to track the work [2].

**Chat.** A week later, a colleague back from holiday opens Copilot in the project chat and asks: "Summarize what I've missed since November 20. What is still open?" [4]. When someone asks Copilot in the group chat about the floor plan, it uses a file only the asker can open and shows a private preview [5]. She sees a draft budget figure, rejects the preview and answers herself.

**Visual.** For the opening, the team needs a poster. In Create, the communications colleague selects the **Poster** tab and the official brand kit, enters the date, the address and one sentence about the event, and generates options [6][7]. She fixes one misspelled word in the generated text and sends the poster to marketing for sign-off.

## Common mistakes with Copilot in Teams

| Mistake | Why it hurts | Fix |
|---|---|---|
| Transcription policy off, Copilot policy on default | Copilot needs a transcript and stays unusable [1] | Align both policies before rollout |
| Using Facilitator for confidential talks | Notes are visible to all internal participants [3] | Use private Copilot with "Only during the meeting" |
| Expecting Copilot after an "Only during" meeting | Without a transcript there is nothing to ask about later [2] | Save results before the meeting ends |
| Approving a group chat preview without reading it | Content from restricted files reaches everyone [5] | Read, then approve or reject |
| Asking about a two-month-old chat without a date | Copilot looks back 30 days by default [4] | Name the time frame in the prompt |
| Making company posters in a personal Designer account | Designer is for personal, non-commercial use [9] | Use Create with the official brand kit |

## Limits and licensing as of December 2026

- **License:** Copilot in meetings needs the add-on Copilot license for each user who wants to prompt it [1]. Adding Copilot to a group chat or asking it there also needs a license [5]. Adding Facilitator needs a license; viewing its notes does not [3].
- **Preview features:** Copilot in Teams group chats is in public preview [5]. Some Facilitator features (task management by @mention, PowerPoint decks, verbal phishing monitoring) are in public preview [3].
- **No Copilot** in end-to-end encrypted meetings [1], in meetings hosted outside your organization [2], in meeting chats as a group chat member, or in chats with yourself [5].
- **Retention:** Purview may retain Copilot prompts and responses from meetings even without a transcript [1].
- **Visuals:** Create with brand kits requires a Microsoft Copilot Premium license [6]. Designer is for personal use with a Microsoft account [9].

Microsoft changes these features often. Re-check the source pages before you train people.

## Unit 5 checklist

- [ ] I know which Teams meeting policy applies to me and whether it requires a transcript
- [ ] I use "Only during the meeting" or Off for sensitive meetings
- [ ] I choose Facilitator only when shared notes are wanted
- [ ] I save meeting results before the transcript or history can disappear
- [ ] I add a time frame when I ask Copilot about older chats
- [ ] I read the private preview before I share a group chat answer
- [ ] I use Create with the official brand kit for work visuals and proofread every word

## FAQ

### How do I use Copilot in a Teams meeting?

Select **Copilot** in the meeting controls to open your private Copilot chat, then use **View prompts** or type your own question [2]. After the meeting, open the meeting chat and select **Open Copilot**, or use the **Recap** tab [2]. You need a Copilot license, and the meeting's "Allow Copilot and Facilitator" option must not be Off [1][2].

### Can Copilot summarize a Teams meeting without recording or transcription?

Yes, during the meeting. With "Only during the meeting", Copilot uses speech-to-text data that isn't saved after the meeting ends [1]. After the meeting you can't ask about the spoken content, because that needs a transcript [2]. With the default admin policy, a transcript is required, so your admin must allow the "Only during" option first [1].

### Why is Copilot greyed out in my Teams meeting?

Common causes: you have no Copilot license, the organizer set Copilot to Off, the admin policy requires a transcript and nobody started one, the meeting is end-to-end encrypted, or it is hosted by another organization [1][2]. Check them in that order.

### Can people without a Copilot license see Copilot results in Teams?

Partly. They can read answers that a licensed colleague shares in a group chat, but they can't @mention Copilot [5]. In meetings, they can view Facilitator notes and updates [3]. They can't open the private Copilot pane in a meeting [1].

### What is the difference between Copilot and Facilitator in Teams?

Private Copilot answers only the person asking [1]. Facilitator takes shared notes on a Loop page that internal participants see and can edit, answers questions in the meeting chat and tracks the agenda [3]. Both are controlled by the "Allow Copilot and Facilitator" meeting option [2].

### Can I use Microsoft Designer for company marketing material?

As of December 2026, Microsoft licenses Designer for personal, non-commercial use with a Microsoft account [9]. For work visuals, use Create in the Microsoft Copilot app with your organization's brand kit, which requires a Microsoft Copilot Premium license [6].

## Conclusion and next steps

Copilot in Teams works well when three settings line up: the admin's meeting policy, the organizer's "Allow Copilot and Facilitator" option and the user's license. Once they do, the habits are simple. Pick the meeting mode on purpose. Use Facilitator when the team needs one set of notes. Name a time frame in chats. Read the private preview in group chats before you share. For visuals at work, use Create with the official brand kit and proofread the text.

Your next steps:

1. Ask your admin which meeting policy you have, or check it yourself in the Teams admin center if you are the admin.
2. In your next team meeting, try one prompt from the table above and save the result.
3. Catch up on one long chat with "Summarize what I've missed."
4. Make one poster or banner in Create with the official brand kit.
5. Continue with [unit 6, Copilot Pages and Notebooks](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-pages-and-notebooks/), to keep the results you just produced. Later units cover [Loop, SharePoint and Teams as places to store work](https://www.m365.fm/learn/course/copilot-productivity-professional/loop-vs-sharepoint-vs-teams/) and [privacy and memory in Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-privacy-and-memory/).

All 20 units, the videos, the final test and the certificate are on the [Copilot Productivity Professional course page](https://www.m365.fm/learn/course/copilot-productivity-professional/). Related terms: [Facilitator agent](https://www.m365.fm/entity/facilitator-agent/), [intelligent recap](https://www.m365.fm/entity/intelligent-recap/), [Teams meeting transcription](https://www.m365.fm/entity/teams-meeting-transcription/) and [Microsoft Designer](https://www.m365.fm/entity/microsoft-designer/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened and checked on December 4, 2026 (S).

1. Manage Microsoft 365 Copilot in Teams meetings and events (last updated October 26, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftteams/copilot-teams-transcription (S)
2. Catch up on meetings with Microsoft Copilot in Teams (updated November 18, 2026). Microsoft Support. https://support.microsoft.com/en-us/copilot-teams (S)
3. Facilitator in Microsoft Teams meetings (updated November 18, 2026). Microsoft Support. https://support.microsoft.com/en-us/teams/copilot/facilitator-in-microsoft-teams-meetings (S)
4. How to use Microsoft 365 Copilot in Teams chats and channels. Microsoft Support. https://support.microsoft.com/en-us/office/use-copilot-in-microsoft-teams-chat-and-channels-cccccca2-9dc8-49a9-ab76-b1a8ee21486c (S)
5. How to use Microsoft 365 Copilot in Teams group chats. Microsoft Support. https://support.microsoft.com/office/how-to-use-microsoft-365-copilot-in-teams-group-chats-2c613de4-cd26-4ae3-9e4b-6905d745d991 (S)
6. Create and manage official Brand kits in the Microsoft Copilot app (October 2026). Microsoft Support. https://support.microsoft.com/Microsoft-365-Copilot/create-and-manage-official-brand-kits-in-the-microsoft-365-copilot-app (S)
7. Create branded images, banners, and posters in the Microsoft Copilot app. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/create-branded-images-banners-and-posters-in-the-microsoft-365-copilot-app (S)
8. Enterprise brand manager policy setup (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/enterprise-brand-manager (S)
9. Frequently asked questions about Microsoft Designer. Microsoft Support. https://support.microsoft.com/en-us/designer/frequently-asked-questions-about-microsoft-designer (S)

# Editorial notes

- Unit 5 of 20, course `copilot-productivity-professional`, videos wjYeCF-QRSs (Copilot in Teams setup, 21:09) and CMUW-lUT36Y (Microsoft Designer, 22:18). The site embeds them before the first H2; no YouTube links in the text.
- Main keyword "Copilot in Teams" chosen for the broad how-to intent. The blog post "Copilot in Teams Meetings: Notes, Summaries and Recap Setup" targets the narrower meeting-recap intent and is linked, not duplicated. The neighbouring unit 6 article owns Pages, Notebooks, Researcher and Analyst; this article only points to it.
- Outdated video statements handled in prose (Step 1 and the Designer section): Designer for work content (now Create with brand kits), "learning" brand kit, co-editing in SharePoint/Teams, Fabric Dataflows Gen2 (pointed to unit 10), undocumented time-loss figures.
- Practical guidance without a Microsoft source is marked as our recommendation: the two-policy plan, the visual workflow, the prompt table (except the two Microsoft examples) and both worked examples (illustrative).

## Review log

### Round 1: draft 2026-12-04

- Read the brief, the unit 5 section, sources [21] to [25] and the fact-check log of the big article "How to Use Microsoft 365 Copilot", the German transcripts of both videos and their English chapter summaries.
- Re-opened every source today. New since the big article: the user-side meeting page [2] (late-join catch-up after five minutes, 1,300-character export to Word, tables to Excel, recurring meeting history, external meetings), Facilitator [3], official brand kits [6] and the brand manager policy [8]. The group chat page [5] now says the feature is in public preview; the article says so.
- PowerShell values for the meeting policy taken from [1]; the page has no sample command for `EnabledWithTranscript`, so the article only shows `EnabledWithTranscriptDefaultOn`.
- Not claimed because no source states it: supported meeting languages, Planner and Power BI handoff from meetings, a license requirement for chat and channel summaries on page [4] (the license statement comes from [1] and [5]), prices (see unit 1).
- Checked: no exam codes, no Microsoft certification wording, no em dashes, no YouTube links. Internal links: course page (3), units 1, 3, 4, 6 (3), 7, 10, 17; blog posts verified in `imports/blog/en/` (author mirko-p); entities `facilitator-agent`, `intelligent-recap`, `teams-meeting-transcription`, `microsoft-designer`, `mirko-peters` verified in `data/entities.json`.
- Open: recheck preview status of group chats [5] and Facilitator extras [3] monthly; the brand kit pages say Home is still rolling out, so menu names may change.

### Round A: fact check 2026-12-04

- Re-opened [1], [2], [3], [5], [6], [9]. Confirmed: license, admin path, four policy values with PowerShell values and organizer defaults, E2EE, 1,000 attendees, large-audience events, Purview retention, "Only during" speech-to-text [1]; organizer options, transcription not required to turn on, external meetings, five-minute late join, pop-out, 1,300 characters to Word, tables to Excel, export blocks, recurring and deleted transcript history, recap licensing [2]; Facilitator roles and license, visibility, Loop notes, meeting types, public preview extras, enable steps, notes start a few minutes in [3]; group chat preview status and rules [5]; Create path, Premium license, kit contents, User vs Official, PowerPoint steps [6]; Designer personal use, one brand kit, text errors, C2PA [9].
- Fixed: Facilitator label limitation narrowed to what [3] says (it can't read the agenda from invites or notes with a sensitivity label that requires encryption).
- Word count H1 to end of conclusion: 4581.

### Round B: critic/SEO/expert 2026-12-04

- Short answer now scopes the license requirement to Copilot in meetings and chats (per [1][5]) instead of "Copilot in Teams" in general, since Copilot Chat is also available in Teams.
- Meta description trimmed to 154 characters (was 156 by count).
- Search intent answered in the short answer; keyword in H1, intro and H2s; FAQ 6 questions; course page linked 3 times; previous (unit 4) and next (unit 6) links correct. No text added; close to the 4,600 maximum.
- Word count H1 to end of conclusion: 4587.
