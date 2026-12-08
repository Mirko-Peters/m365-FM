# SEO metadata

| Field | Value |
|---|---|
| Meta title | Prioritize Tasks with Copilot: Work Smarter, Not Faster (55 characters) |
| Meta description | Prioritize tasks with Copilot using the Eisenhower matrix, a weekly routine and rules that stop unchecked AI output from slowing your team down. (144 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/work-smarter-with-copilot/ |
| Main keyword | prioritize tasks with Copilot |
| Search intent | Practical: "how do I use Microsoft 365 Copilot to decide what matters, not just to produce more". Secondary: "why does AI output slow my team down and what do I do about it". Audience: knowledge workers, team leads, Copilot champions |
| Secondary keywords | Eisenhower matrix Copilot, Copilot prioritization prompt, Copilot time management, AI workslop, digital debt Copilot, verify Copilot output, decision velocity, Copilot assisted hours |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3651 (`wc -w`, H1 to end of conclusion, after Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web search for "prioritize tasks with Microsoft Copilot Eisenhower matrix prompt", "Copilot time management prompts" and "AI workslop".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| techcommunity.microsoft.com "Microsoft 365 Copilot: your time and project management advisor" (May 2025) | 1,000 | Microsoft prompts for daily lists, reminders and a Must-Do / Should-Do / Could-Do sort | No definitions of urgent and important, no verification step, no routine, no measurement |
| clickup.com "Best AI prompts for Eisenhower matrix prioritization" | 900 | Three sample prompts, FAQ | Not about Microsoft 365; unsourced productivity claims; no guidance on checking AI placements |
| m365.fm blog "Mastering the Eisenhower matrix with Microsoft 365 Copilot" (our own) | 1,000 | Explains the matrix and the Microsoft 365 tools around it | No prompt text, no digital debt, little on verification |
| axios.com on the Stanford and BetterUp "workslop" study (September 2025) | 600 | Numbers on how much time low-quality AI work costs | News piece; no countermeasures inside Microsoft 365 |

**Gaps this article fills:** no ranking page combines prioritization with Copilot and the cost of checking AI output. This article gives prompts with your own definitions of urgent and important, a weekly routine with scheduled tasks, a "trust budget" for checking output, named patterns of digital debt with countermeasures, a worked example, and a simple way to measure whether work got better, not just faster. Licensing and feature status are as of December 2026.

---

# Prioritize Tasks with Copilot: Work Smarter, Not Just Faster

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** To prioritize tasks with Copilot, let it collect your open items from mail, chats and meetings, then sort them with your own written definitions of "urgent" and "important", for example in an Eisenhower matrix. You make the final call. Working smarter also means limiting how much AI output you produce, because every unchecked summary or draft costs someone time later [1][3][8].

> **Key takeaways**
> - Copilot is good at sorting and bad at judging. Write down what "urgent" and "important" mean for you, put it in the prompt, and ask Copilot to mark items it is unsure about.
> - Collecting action items from your mail, chats and meetings on its own needs the paid Microsoft 365 Copilot license. With Copilot Chat, paste or attach your list first [2].
> - A weekly routine of about 30 minutes, with the Monday and Friday prompts set up as Scheduled tasks, does more than daily ad hoc prompting [4].
> - AI output is cheap to make and expensive to check. Microsoft itself warns that overreliance happens "mainly because mistakes in AI outputs may be hard to detect" [1].
> - Measure one recurring task by time, corrections and follow-up questions. Microsoft's "Copilot assisted hours" are estimates, not proof of better work [7].

> **About this unit:** This article belongs to unit 4 of **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free m365.fm video course with 20 units, a final test and a certificate. The course is our own program and is not a Microsoft certification. Previous unit: [Prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/). Next unit: [Copilot in Teams and Designer](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-in-teams-and-designer/).

## Why faster is not the same as smarter

Copilot makes text cheap. A summary takes seconds, a first draft a minute. That is the "faster" part, and [unit 3 on prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/) covers it in detail.

"Smarter" asks two different questions:

1. **Are you working on the right things?** A day full of ticked boxes can leave the one important project untouched.
2. **Does the output help anyone decide?** A team that produces three times more documents but trusts none of them is slower, not faster.

The two videos of this unit cover one question each. The first applies the Eisenhower matrix to Microsoft 365 and Copilot. The second describes "digital debt": unchecked AI output that piles up faster than people can read it. This article follows the same order.

## The Eisenhower matrix in two minutes

The first video starts with a familiar picture: a long task list where a two-minute errand sits next to a customer presentation, as if both weighed the same. The [Eisenhower matrix](https://www.m365.fm/entity/eisenhower-matrix/) fixes that with two questions per task. Is it urgent? Is it important?

| | Urgent | Not urgent |
|---|---|---|
| **Important** | Do it now | Schedule it |
| **Not important** | Delegate or batch it | Drop it |

The quadrant that matters most is "important but not urgent". Strategy work, preparation and learning live there. They never shout, so a flat task list buries them. The whole point of the matrix is to give those items a protected place in your calendar.

The matrix is old and simple. Its weak spot is maintenance: sorting every new item takes effort, so most people stop after a week. That is where Copilot helps.

## How to prioritize tasks with Copilot: four steps

Copilot helps with the sorting, not the judgment. The quality of the result depends on your definitions, so the steps start there.

### Step 1: Write your own definitions

Before you prompt, write two sentences. They change every quarter, so keep them in a note you can paste.

- **Important means:** it affects [our customer launch on March 3] or [my team's budget], or my manager asked for it by name.
- **Urgent means:** someone is blocked, or a deadline is within 48 hours.

Without these sentences Copilot falls back on general signals like "the sender wrote ASAP". That is exactly the noise the matrix should filter out. The first video makes the same point: if you only ask for a task summary, you get a plain summary. You have to name urgency and importance as categories.

### Step 2: Collect your open items

With the Microsoft 365 Copilot (Premium) license, Copilot can search your mail, chats, meetings and files through Microsoft Graph and Work IQ [2]:

> "List action items assigned to me in emails, Teams chats and meeting recaps since Monday. For each one give the source, the person who asked and any due date mentioned."

Meeting items depend on the meeting setup. After a meeting, Copilot can answer questions about what was said only if a transcript is available [5].

With Copilot Chat (Basic), Copilot does not read your mailbox on its own [2]. Export or copy your open items from Planner, To Do or your notes and paste them into the chat.

### Step 3: Sort with the matrix

> "Sort these items into four groups: urgent and important, important but not urgent, urgent but not important, neither. Important means: [your definition]. Urgent means: [your definition]. Explain each placement in one line. Mark every item where you are unsure, and say what information is missing."

Microsoft's own time-management prompts use a similar three-way sort into Must-Do (urgent and important), Should-Do (important but not urgent) and Could-Do [3]. The four-group version keeps the "drop it" quadrant, which is where most of the time savings come from.

### Step 4: Check and act

Review the "unsure" items yourself. Then check a sample of the rest by opening the source. If Copilot used a summary, the numbered citations in Outlook's **Summary by Copilot** take you to the original message [9]. After that:

- **Do now:** block time today.
- **Schedule:** create focus blocks in your calendar this week.
- **Delegate or batch:** forward, or collect in one 30-minute slot.
- **Drop:** decline or archive, and tell the sender if they expect something.

### A note on the video's automation claims

The first video describes Copilot posting a recap after a Teams meeting with tasks already sorted into quadrants, "without any effort". That overstates it. Copilot sorts into Eisenhower quadrants only when you ask it to with a prompt like the one above. The intelligent recap itself requires Teams Premium or the Microsoft Copilot license [5].

The video also shows routing tasks automatically with [Power Automate](https://www.m365.fm/entity/power-automate/), for example flagged emails into [Microsoft Planner](https://www.m365.fm/entity/microsoft-planner/) buckets by quadrant. That is a reasonable next step once your manual routine has worked for a few weeks. Automating a sorting rule you have not tested only moves the mess faster. Unit 14 of the course covers [automating reports and tasks](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/) properly.

## A weekly priority routine (about 30 minutes)

A routine beats a one-off effort. This one fits into an ordinary week:

| When | Time | Prompt or action |
|---|---|---|
| Monday morning | 15 min | Collect (step 2), sort (step 3), move "important, not urgent" items into focus blocks |
| Daily | 3 to 5 min | "Which of my important items have no time blocked this week?" |
| Friday morning | 10 min | "Which emails I sent this week have no reply yet?" and "Which action items from this week's meetings are still open?" |

Set up the Monday and Friday prompts as **Scheduled tasks**. As of December 2026, you can hover over a prompt and select **Schedule this**, or create the task in Copilot Chat or in Task Hub, then choose when and how often it runs [4]. Scheduled tasks need a Microsoft Copilot license and, in the initial release, run in Copilot Chat in the web or desktop app, not in Teams, Outlook or mobile [4]. The results wait for you when you start the day.

Two habits make the routine stick:

- **Protect one focus block per day** for the "important, not urgent" quadrant. See our entry on [focus time](https://www.m365.fm/entity/focus-time/).
- **Review your definitions monthly.** When the customer launch is over, "important" means something else.

## Digital debt: when AI output slows you down

The second video of this unit opens with a team that produced far more content after the Copilot rollout, while leaders trusted less of it. It calls the result digital debt: AI-made artifacts that nobody checked, which pile up faster than people can read them. Like financial debt, it charges interest. Every unchecked summary is a decision someone may make on wrong facts later. Our entry on [digital debt](https://www.m365.fm/entity/digital-debt/) has more background.

This is not only a video argument. Researchers at Stanford and BetterUp coined the term "workslop" for AI-generated work that "appears polished but lacks real substance". In their survey of 1,150 US desk workers, 40% said they had received such work in the past month, and each instance took nearly two hours to deal with [8]. These are survey estimates, not measured times, but the direction is clear: low-quality AI output moves work from the writer to the reader.

Microsoft states the underlying risk in its application card for Copilot: "Overreliance on AI happens when users accept incorrect or incomplete AI outputs, mainly because mistakes in AI outputs may be hard to detect" [1]. The same page says Copilot "may include information in its response that isn't present in its input sources" [1].

### Three patterns to watch for

| Pattern | What it looks like | Countermeasure |
|---|---|---|
| **Passive delegation** | People approve or send AI output they did not read | Rule: nobody approves what they did not read; review depth set per output type |
| **Context poisoning** | One wrong AI summary sits in a shared Loop component or channel, and everyone builds on it | Summaries that inform a decision name their sources; wrong ones are corrected in place, not answered with a new summary |
| **Completeness bias** | A 12-slide deck with a clean layout looks like a finished strategy | Judge the argument, not the format; ask "which decision does this support?" |

The video adds a fourth pattern: flows built with AI help that run in one person's account and break silently when that person leaves. That belongs to automation governance and is covered in later units of the course.

### A note on the video's stories

The second video tells several dramatic stories, for example a flow that nearly deleted years of customer files. They are presented as experience from client work and cannot be verified. Use them as illustrations of the risk, not as data. The term "kill switch governance" in the video is the speaker's own label, not a Microsoft feature name.

## The hidden time cost of checking AI output

Every AI output has two costs: making it and checking it. Copilot cuts the first. The second stays, and it lands on whoever reads the output. The video makes the point with simple arithmetic: if a draft saves 13 minutes for the writer but adds two hours of review for leadership, nobody saved anything.

### Set a "trust budget" per output type

Decide in advance how much checking each type of output needs. A simple team agreement:

| Output type | Risk if wrong | Minimum check |
|---|---|---|
| Personal notes, brainstorm lists | Low | None, they are not shared |
| Internal summary for your own team | Medium | Open one citation per key fact |
| Recap with owners and due dates | Medium | Every owner and date against the transcript or thread |
| Customer email, offer, contract text | High | Read in full; check every number and promise |
| Personnel matters, performance, legal commitments | High | Human-written, Copilot only for wording, if at all |

The table gives you a rule of thumb: if you cannot afford the check, do not generate the output. A shorter, checked summary is worth more than a long one nobody trusts.

### Prompts that reduce checking time

Some prompts make your review faster:

> "For each statement, give the source document and the exact sentence it is based on."

> "Mark every number you calculated rather than copied from a source."

> "Check your last answer. Which statements are not supported by the sources you cited?"

These prompts do not make the answer correct. They make errors easier to find. Microsoft notes that responses based on business documents include references "for users to verify the response" [1]. Use them.

## Four team rules against digital debt

1. **Every AI summary that informs a decision names its sources.** No source, no decision.
2. **One document is the record.** Copilot drafts go into the existing file or a named Page, not into a new copy each time. [Unit 6 on Pages and Notebooks](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-pages-and-notebooks/) explains where such content lives.
3. **Standardize prompts for recurring work.** Shared team prompts in Prompt Gallery produce comparable outputs, so reviewers compare content, not formats [6].
4. **Measure decisions, not words.** See the next section.

Write the rules down in the team channel and revisit them after a month. Rules that nobody follows are worse than none, because they create false confidence.

## Faster vs. smarter: what to measure

Microsoft's Copilot Dashboard reports "Copilot assisted hours". Microsoft is open about what the number is: "These are broad approximations based on the best available research rather than precise calculations" [7]. The metric multiplies Copilot actions by research-based factors, for example "6 minutes per search or summary action" and "6 minutes per creation action" [7]. As of December 2026, the dashboard is available to Microsoft 365 or Office 365 business and enterprise customers with Exchange Online; the impact page needs at least one assigned Copilot license [7].

Assisted hours measure activity. They do not tell you whether the work got better. For your own team, pick one recurring task and track three numbers for four weeks before and four weeks after:

| Measure | How to capture | Smarter if |
|---|---|---|
| Time to done | Start to sent, noted by the author | Goes down |
| Corrections | Changes requested by the reviewer | Stays flat or goes down |
| Follow-up questions | Questions the output triggers | Goes down |

If time goes down and corrections go up, you are faster, not smarter.

The second video proposes "decision velocity": the time from a question to a decision that holds. It is harder to fake than hours saved, and it fits leadership reporting. A simple version: note the date a question is raised and the date a decision is recorded, and count how many decisions get reopened. [Unit 19 on whether Copilot is worth it](https://www.m365.fm/learn/course/copilot-productivity-professional/is-microsoft-copilot-worth-it/) builds a full return-on-investment view on top of this.

## Worked example: a team lead's priority Monday

**Situation.** Dana leads a five-person marketing team. A product launch is on March 3. On Monday at 8:30 she has 38 unread emails, three meeting recaps from last week and a vague feeling that the launch plan has not moved. She has the Microsoft 365 Copilot license. The example is illustrative; timings are rough.

1. **Definitions (2 minutes).** She pastes her note: "Important: affects the March 3 launch or the Q1 budget. Urgent: someone is blocked or a deadline is within 48 hours."
2. **Collect (3 minutes).** Her Monday scheduled task has already run the collection prompt [4]. It lists 21 action items with sources.
3. **Sort (4 minutes).** She runs the four-group prompt. Copilot places six items as urgent and important, five as important but not urgent, seven as urgent but not important, and three as neither. It marks four items as unsure.
4. **Check (6 minutes).** She opens the sources of the four unsure items. One "urgent" request from a partner was actually answered on Friday by a colleague. One item in "neither", "confirm photo rights for the launch video", is important: without it the launch video cannot go live. Copilot had no way to know that. She moves it.
5. **Act (5 minutes).** She blocks two focus hours on Tuesday and Thursday for the launch messaging, which had sat in "important, not urgent" for two weeks. She batches the seven "urgent, not important" items into one slot after lunch and delegates two of them. She declines one meeting.
6. **Debt check (2 minutes).** In the team channel she sees a Copilot summary of the launch budget from last week, shared by a colleague. It names no source. Under the team rules, she asks for the source before anyone uses the numbers. The colleague finds that the summary used last quarter's file.

**Result.** About 22 minutes. The important but quiet launch work has time in the calendar, and a wrong budget figure did not reach the steering committee.

**What would break it:** no written definitions, and no check of the "neither" group. Copilot sorts by the signals it sees. The photo-rights item looked like an admin detail.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Asking Copilot "what should I prioritize?" without definitions | It falls back on loud signals like "ASAP" | Paste your definitions of urgent and important |
| Accepting the sort without checking | Copilot cannot know context that is not written down | Check every "unsure" item and a sample of the rest |
| Automating routing before the routine works | Errors get moved faster | Run the manual routine for a few weeks first |
| Producing more summaries to save time | Readers pay the checking cost [8] | Fewer, checked outputs with sources |
| Answering a wrong summary with a new summary | Two versions, no record | Correct the original in place |
| Reporting assisted hours as proof of value | They are estimates of activity [7] | Track time, corrections and follow-ups on one task |
| Letting Copilot rank personnel matters | Requires human accountability | Keep people decisions human |

## Limits and licensing (as of December 2026)

- **Copilot does not know your strategy** unless it is written down in content you can access. Priorities that live only in your head will not show up in the sort.
- **Collection needs Premium.** Searching your mail, chats, meetings and files on its own requires Microsoft 365 Copilot (Premium). Copilot Chat works with what you paste or attach [2].
- **Meeting items need a transcript** for questions after the meeting, and intelligent recap needs Teams Premium or the Microsoft Copilot license [5].
- **Scheduled tasks** need a Microsoft Copilot license and run only in Copilot Chat in the web or desktop app in the initial release [4].
- **Mistakes are hard to spot.** Microsoft names overreliance as a known risk [1]. No prompt removes the need for a human check.
- **Productivity numbers are soft.** Assisted hours are approximations [7]; the workslop figures are survey estimates [8].

## FAQ

### Can Copilot prioritize my tasks automatically?

Not fully. Copilot can collect action items and sort them into categories you define, but it only does so when you prompt it. You have to supply the definitions and check the result, especially items Copilot marks as unsure.

### What is a good Copilot prompt for the Eisenhower matrix?

"Sort these items into four groups: urgent and important, important but not urgent, urgent but not important, neither. Important means [your definition]. Urgent means [your definition]. Explain each placement in one line and mark items where you are unsure."

### Does Copilot see tasks in Planner and To Do?

With Microsoft 365 Copilot (Premium), Copilot works with content you can access through Microsoft Graph [2]. Microsoft's own time-management examples name Outlook, Planner, Teams and SharePoint as data sources [3]. With Copilot Chat, paste or attach your task list instead.

### What is digital debt in Copilot?

Digital debt is the pile of unchecked AI output, such as summaries, drafts and decks, that grows faster than people can review it. It slows teams down because readers have to verify or redo the work. Related research calls such output "workslop" [8].

### How do I check Copilot output without losing the time I saved?

Set a check level per output type, ask Copilot to give the source sentence for each statement, and open citations for key facts [1]. Skip outputs you cannot afford to check.

### How do I measure whether Copilot makes my team smarter?

Pick one recurring task and track time to done, reviewer corrections and follow-up questions before and after. Use Copilot assisted hours only as an activity signal, since Microsoft calls them "broad approximations" [7].

## Conclusion and next steps

To prioritize tasks with Copilot, combine three things: your own written definitions, Copilot's speed at collecting and sorting, and your judgment on the items it is unsure about. Working smarter also means producing less unchecked output and measuring decisions instead of words.

Your next steps:

1. Write your definitions of "urgent" and "important" today.
2. Run the Monday sort and the Friday check for three weeks, then set them up as Scheduled tasks.
3. Agree with your team that AI summaries without sources do not count as decisions.
4. Pick one recurring task and track time, corrections and follow-up questions.

Next in the course is [unit 5 on Copilot in Teams and Designer](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-in-teams-and-designer/), which sets up the meetings your recaps depend on. If you need better prompts first, go back to [unit 3](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/). For keeping teams on track after rollout, see [unit 20 on rollout and the learning center](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-rollout-learning-center/). All 20 units, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/).

More on m365.fm: [Mastering the Eisenhower matrix with Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/mastering-the-eisenhower-matrix-with-microsoft-365-copilot/) and [Copilot hallucination risks explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-hallucination-risks-explained/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He writes and records the Copilot Productivity Professional course.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked for this article.

1. Application card: Microsoft Copilot (for organizations) (overreliance, ungrounded content, references for verification, human oversight; last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-transparency-note (S)
2. What is Microsoft Copilot? Microsoft Copilot overview (Copilot Chat Basic, Microsoft 365 Copilot Basic and Premium, Microsoft Graph and Work IQ; last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/plan/copilot-overview (S)
3. Microsoft 365 Copilot: your time and project management advisor (May 16, 2025). Microsoft 365 Insider Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/Microsoft365InsiderBlog/microsoft-365-copilot-your-time-and-project-management-advisor/4413166 (S)
4. Schedule your most used Copilot prompts (Scheduled tasks in Task Hub). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/schedule-your-most-used-copilot-prompts (S)
5. Catch up on meetings with Microsoft 365 Copilot in Teams (transcript requirement, intelligent recap licensing). Microsoft Support. https://support.microsoft.com/en-US/teams/copilot/catch-up-on-meetings-with-microsoft-365-copilot-in-teams (S)
6. Microsoft Prompt Gallery in Copilot (Suggested, Your Prompts, Teams; last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-prompt-gallery (S)
7. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers (Copilot assisted hours, availability; updated November 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)
8. AI "workslop" sabotages productivity, study finds (Stanford and BetterUp survey; September 24, 2025). Axios. https://www.axios.com/2025/09/24/ai-workslop-workplace-efficiency-study (S)
9. Summarize an email thread with Copilot in Outlook (numbered citations). Microsoft Support. https://support.microsoft.com/en-us/outlook/summarize-an-email-thread-with-copilot-in-outlook (S)

# Editorial notes

Unit 4 of the course "Copilot Productivity Professional" (course id `copilot-productivity-professional`). Videos of the unit: VxU7QHltv_Y ("Eisenhower Matrix with Microsoft 365 Copilot Explained") and oounOkLiw8Y ("Copilot Digital Debt: Why AI Output Slows Your Team"). Source material: big article how-to-use-microsoft-365-copilot.md, unit 4 section; all claims re-verified online today.

**Video statements flagged in the text:** VxU7QHltv_Y claims Copilot sorts meeting tasks into quadrants "without any effort" (overstated; only on prompt; recap licensing added). oounOkLiw8Y: client stories unverifiable (marked as illustrations); "kill switch governance" is the speaker's label, not a Microsoft feature. VxU7QHltv_Y opens with an event announcement (M365Con January 2027), not mentioned in the article.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the brief. Main keyword "prioritize tasks with Copilot"; unit title phrase "work smarter, not just faster" in H1.
- Re-verified today: overreliance, ungrounded content and references quotes [1]; three experiences and Graph/Work IQ [2]; Must-Do/Should-Do/Could-Do sort and data sources Outlook, Planner, Teams, SharePoint [3]; Scheduled tasks steps and surfaces [4]; transcript requirement and recap licensing [5]; Prompt Gallery areas [6]; assisted hours quotes, 6 minutes per action, availability [7]; workslop definition, 1,150 respondents, 40%, nearly two hours [8]; Outlook citations [9].
- Not used: a Power Automate template page for flagged emails to Planner (redirected, could not be read); routing is described without naming a template.
- Internal links: course page (3x), units 3, 5, 6, 14, 19, 20; entities eisenhower-matrix, power-automate, microsoft-planner, focus-time, digital-debt (data/entities.json); blog posts mastering-the-eisenhower-matrix-with-microsoft-365-copilot and copilot-hallucination-risks-explained (data/sidebar_related.json). Neighbouring unit articles may not be live yet; check before publishing.
- Overlap with unit 3 kept small: Scheduled tasks and the self-check prompt are referenced briefly with a link back.
- No exam codes, no em dashes, no YouTube links.
- Open: Scheduled tasks surfaces may change; Copilot Dashboard availability rules change often.

### Round A: fact check 2026-12-04

- Re-opened [2], [3], [4], [5], [7], [9]. Confirmed: three experiences and Graph/Work IQ [2]; Must-Do/Should-Do/Could-Do and data sources (post says this needs a Microsoft 365 Copilot license) [3]; Scheduled tasks [4]; transcript requirement and recap licensing [5]; Copilot Dashboard availability, Copilot assisted hours quotes, 6 minutes per action, impact page with at least one Copilot license [7]; Outlook citations [9]. Workslop figures [8] match the Stanford/BetterUp survey (1,150 US desk workers, 40%, nearly two hours per instance).
- Fixed: source [2] URL replaced with the canonical page (learn.microsoft.com/en-us/copilot/plan/copilot-overview).
- No wrong claims found. Word count H1 to end of conclusion: 3647 (close to the 3,600 minimum).

### Round B: critic/SEO/expert 2026-12-04

- Added previous (unit 3) and next (unit 5) links to "About this unit" and aligned its wording with the other units.
- Renamed the worked-example team lead from Priya to Dana, because unit 2 uses Priya for an admin.
- Search intent answered in the short answer; keyword in H1, intro and an H2; meta title 55 and description 144 characters; FAQ 6 questions; course page linked 3 times. Still close to the 3,600 minimum; no text added beyond the links.
- Word count H1 to end of conclusion: 3651.
