# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Prompt Examples That Save Time at Work (46 characters) |
| Meta description | Copilot prompt examples for email, meetings, Excel and reports, plus prompt chains, the four prompt elements and how to save and schedule prompts. (146 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/ |
| Main keyword | Copilot prompt examples |
| Search intent | Practical and informational: "give me prompts I can copy for my daily work in Microsoft 365, and show me how to make them work". Audience: knowledge workers and team leads who already have Copilot Chat or Microsoft 365 Copilot |
| Secondary keywords | Microsoft 365 Copilot prompts, Copilot prompts for email, Copilot prompts for meetings, Copilot prompts for Excel, how to write a Copilot prompt, Copilot prompt framework, prompt chaining Copilot, Copilot Prompt Gallery, Copilot scheduled prompts |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3795 (`wc -w`, H1 to end of conclusion, after Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web search for "Copilot prompt examples", "Microsoft 365 Copilot prompt examples email meetings save time" and related queries. The top results are mostly Microsoft's own pages, university help pages and short vendor lists.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| support.microsoft.com "Get started writing prompts in Microsoft Copilot" | 800 | Official; says a clear goal is the only required part; examples for catch up, create, ask, edit; tells users to verify | No chains, no saving or scheduling, no app-specific steps |
| microsoft.com Inside Track "Top 10 tips for using Microsoft 365 Copilot every day" (June 2025, modified August 2026) | 1,500 | Real employee scenarios: email threads, meeting recaps, weekly summary, briefings | No prompt structure, no chained workflows, no Excel modes, no scheduled prompts |
| support.microsoft.com "Write a great prompt" | 400 | Names goal, context, source and expectations; tips on follow-ups | Elements shown only in an image; no worked examples |
| University help pages and prompt PDFs (for example Carleton, Oregon) | 1,000 to 2,000 | Long copy-and-paste prompt lists | Lists without method; no license distinction between Copilot Chat and Microsoft 365 Copilot |

**Gaps this article fills:** a clear split between prompts that need the Premium license and prompts that work with Copilot Chat, prompt chains for inbox, meetings, Excel and Word to PowerPoint with the real app steps, a four-round iteration loop instead of mega prompts, 15 templates with the four elements already filled in, a worked example with timings, and how to save, share and schedule prompts (Prompt Gallery, Scheduled tasks) as of December 2026.

---

# Copilot Prompt Examples That Save Time: Email, Meetings, Excel and Reports

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** The Copilot prompt examples that save the most time cover recurring work: inbox triage, thread summaries, meeting recaps, first drafts and quick data checks. Each good prompt states a goal, context, a source and expectations. The real savings come from short chains of prompts you check step by step, and from saving and scheduling the prompts that work [1][2][11][12].

> **Key takeaways**
> - Microsoft names four prompt elements: goal, context, source and expectations. Only a clear goal is required, but the other three remove most of the guesswork [1][2].
> - There is no perfect prompt. The same prompt can give different answers, so work in short rounds and check each one [2].
> - Prompts that read your mail, chats, files and meetings on their own need the paid Microsoft 365 Copilot license. With Copilot Chat, attach the file or open the message first [3].
> - Chains save more time than single prompts: inbox, meeting, Excel and Word-to-PowerPoint chains are below with real app steps.
> - Save your best prompts in Prompt Gallery and schedule recurring ones as Scheduled tasks (as of December 2026) [11][12].

> **About this unit:** This article belongs to unit 3 of **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free m365.fm video course with 20 units, a final test and a certificate. The course is our own program and is not a Microsoft certification. Previous unit: [Copilot, Cowork and Autopilot](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-autopilot-explained/). Next unit: [Work smarter with Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/work-smarter-with-copilot/).

## What makes a Copilot prompt save time

A prompt is the instruction you give Copilot. Microsoft Support names four elements of a good prompt: **goal, context, source and expectations** [1]. A second Microsoft page adds an important nuance: "You can put a little or a lot into a prompt, but all that's required is a clear goal" [2].

So why bother with the other three? Because every missing element costs you a follow-up round. If you leave out the source, Copilot guesses which content to use. If you leave out the expectations, you get a format you have to fix by hand. Microsoft's own advice is blunt: "Copilot is limited to your current conversation, so give lots of details" [1].

| Element | Question it answers | Weak | Strong |
|---|---|---|---|
| Goal | What do you want? | "Summarize this." | "Summarize the supplier thread so I can decide on the contract today." |
| Context | Why, for whom, in what situation? | (missing) | "I am the project lead. The steering committee meets Friday." |
| Source | Which content should Copilot use? | (missing) | "Use the thread 'Q1 pricing' and the file Contract_v3.docx." |
| Expectations | Format, length, tone, what to leave out | (missing) | "Five bullets, plain language, open risks last." |

Put together: *"I lead the Atlas project and meet the steering committee on Friday. Summarize the email thread 'Q1 pricing' and Contract_v3.docx so I can decide whether to sign. Give five bullets in plain language, then list open risks with the source for each."*

Microsoft also lists a few small habits that matter more than they look [1]:

- **Use quotation marks** around text you want Copilot to write, change or replace.
- **Type "new topic"** when you switch tasks, so old context does not leak into the new answer.
- **Be clear and polite.** Microsoft says polite language improves Copilot's response, and that punctuation, grammar and capitalization matter [1].

### Which prompts need which license?

Before you copy any template, check what Copilot can see. Microsoft separates three experiences [3]:

| Experience | What it can use | What that means for prompts |
|---|---|---|
| Copilot Chat (Basic) | Mainly web data; work content only when you upload or open it | Attach the file or open the email first, then prompt |
| Microsoft 365 Copilot (Basic) | Copilot inside Word, Excel, PowerPoint and OneNote | App prompts work on the open file |
| Microsoft 365 Copilot (Premium) | Web and organizational data automatically through Microsoft Graph and Work IQ | "My unread emails", "my meetings this week" and similar prompts work |

If you are not sure which one you have, [unit 1 of the course](https://www.m365.fm/learn/course/copilot-productivity-professional/which-microsoft-copilot-do-i-have/) walks you through a quick test. In the templates below, prompts marked **(Premium)** need the paid license.

## Why there is no perfect prompt

The second video of this unit makes this its main point, and it holds up. Many people write a "mega prompt": one long instruction with ten requirements, three tones and a format that contradicts itself. The answer comes back generic, because Copilot tries to satisfy everything at once.

Microsoft's own guidance points the other way. It tells users to "expect some back-and-forth conversation" and notes that "using the same prompt multiple times can result in different responses" [2]. A prompt is not a formula that returns the same result every time. It is the first move in a short conversation.

### The four-round loop

Use this loop for anything that matters:

1. **Ask for the raw material.** "List every decision and open question in this thread, with the date."
2. **Shape it.** "Group these into budget, schedule and scope."
3. **Write the output.** "Draft a 150-word update for the steering committee from this."
4. **Critique it.** "What is missing or weak in this draft? Which claim has no source?"

Each round gives you something you can check in seconds. If round 1 misses a decision, you fix it before it ends up in the email to your boss. That is where the time is saved: not in typing faster, but in avoiding rework.

### Tone is context, not an adjective

The video calls tone "the hidden lever", and that is fair. "Make it professional" tells Copilot little. "The reader is a customer who is already annoyed and reads on a phone" tells it about length, order and wording. Name the reader and the situation, and the tone follows.

### What about newer models?

The same video spends several minutes on GPT-5. That section is now dated. As of December 2026, Microsoft describes an "Auto" mode that routes each prompt to a quick-response or a deeper-reasoning model, so most users no longer pick a model at all [3]. The video's conclusion still holds: better models reward clear prompts. They do not replace them.

## Copilot prompt examples for email

Email is where most people start, and where the first video of this unit puts the biggest time leak. The video opens with the claim that most professionals use "barely 10 percent" of Copilot's potential. It gives no source for that number, so treat it as a hook, not a fact.

**1. Inbox triage (Premium)**
> "Summarize my unread emails since [Monday 8 am] in two lines each. Mark which need a reply from me today and why. Put newsletters and notifications in one line at the end."

**2. Thread summary (any license, with the thread open in Outlook)**
> "Summarize this thread. List decisions, open questions and who owes what, with dates."

In Outlook you can also open the thread and select **Summary by Copilot** (sometimes labeled **Summarize**) at the top. The summary shows numbered citations that open the email they came from [5]. Use those citations before you act on a summary.

**3. Reply draft**
> "Draft a reply that accepts [the new date], declines [the extra scope] politely and proposes [a call on Thursday]. Under 120 words, friendly and direct. Do not promise a price."

**4. Hard email check**
Write the draft yourself, then select the Copilot icon in the toolbar and choose **Coaching by Copilot**. Microsoft says Copilot "will review your email and offer suggestions on improving the tone, clarity, and reader sentiment" [6]. You can apply all suggestions or pick them one by one [6].

**5. Waiting for replies (Premium)**
> "List emails I sent this week that have no reply yet. Table with recipient, subject, date sent and what I asked for."

## Copilot prompt examples for meetings

Meeting prompts depend on how the meeting was set up. Microsoft states that "to ask questions about what was said in the meeting after it ends, there must be a meeting transcript available" [7]. After the meeting, you open Copilot from the meeting chat or the Recap tab [7]. Setting up meeting policies is part of [unit 5 on Copilot in Teams](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-in-teams-and-designer/); here we focus on the prompts.

**6. Meeting prep (Premium)**
> "Prepare me for my [meeting name] meeting. Summarize recent emails, chats and files with the attendees about [topic] and list three questions I should ask."

**7. During the meeting**
Microsoft's own examples are good starting points [7]:
> "Where do we disagree on this topic?"
> "Create a table with the ideas discussed and their pros and cons."

**8. Recap with owners**
> "List the decisions, action items with owners and due dates, and open risks from this meeting. Mark items where no owner was named."

The last sentence matters. A recap that silently assigns owners to unowned tasks creates conflict later.

**9. Follow-up email**
> "Draft a follow-up email to all attendees from this recap. Start with the decisions, then the action items as a table. Under 200 words."

## Copilot prompt examples for Excel, documents and reports

**10. Quick insight in Excel**
Open the workbook and select the Copilot icon in the lower-right corner of Excel [8]. Then:
> "Which three regions changed most since last quarter? Show the numbers and a short reason if the data contains one."

Excel has three modes, and the mode matters more than the prompt [8]:

| Mode | What it does | Use it when |
|---|---|---|
| Edit (labeled "Allow editing") | Can change your workbook directly; this is the default | You work on your own copy |
| Plan | Proposes steps for you to review and confirm before it acts | You want a chart or PivotTable on a shared file |
| Chat only | "Can analyze your workbook data and provide insights without making changes to your workbook" | You only want answers |

Because Copilot in Excel opens in Edit mode by default [8], switch to Chat only or Plan before you prompt on a shared workbook.

**11. First draft in Word**
> "Draft a one-page project brief from /[file 1] and /[file 2]. Sections: goal, scope, timeline, risks. Use the terminology from the source files."

In Word, open Copilot in the bottom-right corner, describe topic, audience, tone, format and length, and type "/" to choose a source file [9].

**12. Rewrite for executives**
> "Rewrite this section for executives: shorter, active voice, lead with the decision we need."

**13. Compare two files**
> "Compare /[file A] and /[file B]. Table with the differences in price, scope and deadlines. Quote the exact clause for each."

**14. Status report**
> "Draft this week's status report in the same structure as last week's report. Mark anything that changed since last week. Use only the files I referenced."

**15. Self-check (use after any important answer)**
> "Check your last answer. Which statements are not supported by the sources you cited? What would I need to verify them?"

Microsoft's application card for Copilot explains why template 15 belongs in every chain: Copilot "may include information in its response that isn't present in its input sources" [4]. The self-check does not replace your own review, but it often points to the weak spot.

## Prompt chains: where the real time savings are

The first video of this unit argues that single prompts give small wins and chains give real ones. That matches practice. A chain links three or four prompts, each producing something you can check, across one or more apps. You stop switching between tools and retyping context.

### Inbox chain (Outlook, 10 minutes each morning)

1. Run template 1 in Copilot Chat (Premium) for the overview.
2. Open the two most important threads and use **Summary by Copilot** to check the details through its citations [5].
3. Draft replies with template 3.
4. For any sensitive reply, run **Coaching by Copilot** before you send [6].

### Meeting chain (before and after)

1. The day before: template 6 for preparation.
2. During the meeting: template 7 if the discussion drifts.
3. Right after: template 8 for the recap with owners.
4. Same day: template 9 for the follow-up email, then check every owner and date against the transcript.

### Excel chain (data to slide)

1. Open the workbook and switch to **Chat only** [8]. Run template 10.
2. Switch to **Plan** and ask for a chart. Review the proposed steps before Copilot acts [8].
3. Paste the chart into PowerPoint and ask Copilot for one slide with a headline and two supporting points.

### Document chain (Word to PowerPoint)

1. Draft in Word with template 11 and improve it in short rounds [9].
2. Format headings with Word Styles. Microsoft says Copilot "will better understand your source document structure" when Styles are used [10].
3. In PowerPoint, start from your organization's template, open Copilot from the bottom-right corner and describe the deck, pointing to the Word file. Copilot works best with Word documents smaller than 24 MB [10].
4. Delete slides that only repeat the document. Check every number.

The Inside Track team at Microsoft describes similar daily habits, such as weekly summaries in a table and daily briefings, and adds a reminder that "you do need to check its work" [13].

## Worked example: a project lead's Thursday

**Situation.** Sam leads a software rollout. It is Thursday at 8:30. Sam has 45 unread emails, a steering committee meeting at 14:00 and must send a written update by Friday noon. Sam has the Microsoft 365 Copilot license. The example is illustrative; the timings are rough.

1. **Inbox (10 minutes).** Sam runs template 1. Copilot lists 45 emails; seven need a reply today. Sam opens the two most urgent threads and checks them with **Summary by Copilot**. One summary says the vendor "confirmed the new date". The cited email actually says "we will try". Sam catches it because the citation is one click away [5].
2. **Meeting prep (8 minutes).** At 13:30 Sam runs template 6 for the steering committee. Copilot suggests three questions. Sam keeps two and replaces one with the vendor risk found in step 1.
3. **Recap (5 minutes).** After the meeting, Sam opens Copilot from the meeting chat and runs template 8 [7]. Copilot marks two action items without an owner. Sam assigns them in the follow-up email (template 9).
4. **Written update (20 minutes).** On Friday morning Sam uses the four-round loop in Word: raw list of decisions from the recap and the two key threads, grouping into budget, schedule and scope, a 300-word draft, then template 15 as a critique. Copilot flags one sentence about budget that has no source. Sam removes it.
5. **Make it repeatable (3 minutes).** Sam saves templates 1, 8 and 15 to Prompt Gallery and schedules template 5 for every Friday at 9:00 [11][12].

**What would break it:** skipping the citation check in step 1. A confident summary of "confirmed" would have gone straight into the update to the steering committee.

## Save, share and schedule your prompts

A prompt that works should not be retyped every week.

### Prompt Gallery

Microsoft describes Prompt Gallery as "a resource of Microsoft-created prompts, videos, and articles that help your users understand and use Microsoft Copilot effectively" [11]. It is available in Microsoft Copilot and Copilot Chat and has three areas [11]:

- **Suggested:** Microsoft-curated prompts.
- **Your Prompts:** prompts you created and saved.
- **Teams:** prompts saved and shared with a team.

Shared team prompts are the easiest way to get comparable output across a team. If everyone writes the weekly status report with the same prompt, reviewers compare content, not formats. Admins can track usage and export prompts that users saved, liked or shared [11]. For more ideas on how teams manage shared prompts, see our post on [Copilot prompt management strategies](https://www.m365.fm/community/u/mirko-p/blog/copilot-prompt-management-strategies-best-practices-and-governance/) and the [Copilot Prompt Gallery](https://www.m365.fm/entity/copilot-prompt-gallery/) entry.

### Scheduled tasks

As of December 2026, scheduled prompts are called **Scheduled tasks** and require a Microsoft Copilot license [12]. You can create one in three ways [12]:

1. Hover over a prompt you already sent and select **Schedule this**.
2. Create a scheduled task directly in Copilot Chat.
3. Create one from **Task Hub**.

You then choose when and how often the prompt runs, for example every weekday or every Friday [12]. Scheduled tasks appear under the **Scheduled** tab in Task Hub, where you can run, edit, pause or delete them. Paused tasks move to the Inactive section [12]. In the initial release, Scheduled tasks run in Copilot Chat in the web or desktop Copilot app. Teams, Outlook and mobile are not included [12]. Microsoft notes that the new Home starting point is still rolling out, so your screens may look different [12].

Good candidates for a schedule:

- Monday 8:00: open action items from last week's meetings (Premium).
- Friday 9:00: sent emails still waiting for a reply (template 5).
- Daily 8:30: a digest of two key Teams channels (Premium).

[Unit 4](https://www.m365.fm/learn/course/copilot-productivity-professional/work-smarter-with-copilot/) builds a weekly priority routine on top of these schedules.

## Common mistakes with Copilot prompts

| Mistake | Why it hurts | Better |
|---|---|---|
| Typing keywords like a search box ("budget Q3") | Vague prompts get vague answers | State goal, context, source and expectations [1] |
| One mega prompt for a complex task | Errors hide in long outputs; conflicting instructions | The four-round loop |
| Expecting Copilot Chat to know your inbox | Basic experiences use work content only when you provide it [3] | Open the message or attach the file, or use the Premium license |
| Running Edit mode on a shared workbook | Edit is the default and changes the workbook directly [8] | Chat only or Plan first |
| Trusting a summary without its citations | Copilot can produce content not present in its sources [4] | Open at least one citation per decision |
| Asking for a meeting recap with no transcript | Post-meeting questions need a transcript [7] | Check the meeting setup before it starts |
| Retyping the same prompt every week | Inconsistent results, wasted time | Save to Prompt Gallery, schedule as a task [11][12] |

## Limits and licensing (as of December 2026)

- **Prompts do not create access.** Copilot only uses content you can already open. A perfect prompt cannot find a file you have no permission for, or one that sits outside Microsoft 365 without a connector ([unit 9](https://www.m365.fm/learn/course/copilot-productivity-professional/connect-your-data-to-copilot/) covers connectors).
- **Results vary.** The same prompt can give different answers [2]. Templates make results more consistent, not identical.
- **Summaries leave things out.** That is what makes them short. Read the original when the stakes are high.
- **License split.** Copilot Chat works with what you give it. Prompts about "my emails" or "my meetings" need Microsoft 365 Copilot (Premium) [3]. Scheduled tasks need a Microsoft Copilot license [12]. Intelligent meeting recap is part of Teams Premium or the Microsoft Copilot license [7].
- **Features move.** Button names, the Home page and the Task Hub were still rolling out in December 2026 [12]. Expect small differences in your tenant.

## FAQ

### What are good Copilot prompt examples for beginners?

Start with three: a thread summary ("Summarize this thread. List decisions, open questions and who owes what"), a reply draft with clear limits, and a meeting recap with owners and due dates. They are low risk and easy to check. Add the four elements (goal, context, source, expectations) once the basics work [1].

### How do I write a good prompt for Microsoft 365 Copilot?

Name the goal, give context, point to the source and state your expectations for format and length [1]. Only the goal is required [2], but each missing element usually costs you a follow-up round.

### Why does Copilot give a different answer to the same prompt?

Microsoft says that "using the same prompt multiple times can result in different responses" [2]. This is normal for language models. Fixed templates, named sources and clear expectations make the answers more consistent.

### Can I save and reuse Copilot prompts?

Yes. Save them under Your Prompts in Prompt Gallery, or share them with a team [11]. Recurring prompts can run automatically as Scheduled tasks with a Microsoft Copilot license, as of December 2026 [12].

### Do Copilot prompts work without the paid license?

Partly. Copilot Chat answers prompts with web data and with files or messages you provide. Prompts that search your mail, chats, meetings and files on their own need Microsoft 365 Copilot (Premium) [3].

### What is a prompt chain in Copilot?

A sequence of short prompts where each step produces something you check before the next one, for example inbox overview, thread summary, reply draft and tone check. Chains avoid the errors of one long prompt and remove context switching between apps.

### How do I get Copilot to summarize a Teams meeting?

Turn on transcription during the meeting if you want to ask questions afterwards. Then open Copilot from the meeting chat or the Recap tab and ask for decisions, action items with owners and open risks [7].

## Conclusion and next steps

Good Copilot prompt examples are not magic sentences. They are short, specific instructions with a goal, context, a source and expectations, used in chains you can check. Time is saved when you avoid rework, not when you type faster.

Your next steps this week:

1. Copy templates 1, 2 and 8 and use them every day for five days.
2. Run the four-round loop on one document that matters.
3. Add template 15 to every answer that feeds a decision.
4. Save your three best prompts in Prompt Gallery and schedule one as a Scheduled task.

Then continue with [unit 4: Work smarter, not just faster](https://www.m365.fm/learn/course/copilot-productivity-professional/work-smarter-with-copilot/), which uses these prompts to set priorities and keeps AI output from piling up. If you missed it, [unit 2 on Copilot, Cowork and Autopilot](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-autopilot-explained/) explains when a prompt is enough and when multi-step work belongs to Cowork. For saving answers as shared documents, see [unit 6 on Pages and Notebooks](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-pages-and-notebooks/). All 20 units, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/).

More prompt ideas on m365.fm: [Copilot prompts for Outlook and Teams meetings](https://www.m365.fm/community/u/mirko-p/blog/copilot-prompts-for-outlook-and-teams-meetings/) and the [complete guide to Copilot prompts for Excel](https://www.m365.fm/community/u/mirko-p/blog/complete-guide-to-copilot-prompts-for-excel/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He writes and records the Copilot Productivity Professional course.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked for this article.

1. Write a great prompt in Microsoft Copilot (four elements: goal, context, source, expectations; tips). Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/write-a-great-prompt-in-microsoft-365-copilot (S)
2. Get started writing prompts in Microsoft Copilot ("all that's required is a clear goal"; same prompt can give different responses). Microsoft Support. https://support.microsoft.com/Microsoft-365-Copilot/get-started-writing-prompts-in-microsoft-365-copilot (S)
3. What is Microsoft Copilot? Microsoft Copilot overview (three experiences, Auto mode; last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/plan/copilot-overview (S)
4. Application card: Microsoft Copilot (for organizations) (ungrounded content, overreliance; last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-transparency-note (S)
5. Summarize an email thread with Copilot in Outlook. Microsoft Support. https://support.microsoft.com/en-us/outlook/summarize-an-email-thread-with-copilot-in-outlook (S)
6. Get email coaching with Copilot in Outlook. Microsoft Support. https://support.microsoft.com/office/email-coaching-with-copilot-in-outlook-91a3cd56-1586-4a31-85c7-2eb8cdb02405 (S)
7. Catch up on meetings with Microsoft 365 Copilot in Teams (transcript requirement, example prompts, licensing of intelligent recap). Microsoft Support. https://support.microsoft.com/en-US/teams/copilot/catch-up-on-meetings-with-microsoft-365-copilot-in-teams (S)
8. Get started with Copilot in Excel (Edit, Plan and Chat only modes). Microsoft Support. https://support.microsoft.com/en-us/office/get-started-with-copilot-in-excel-d7110502-0334-4b4f-a175-a73abdfc118a (S)
9. Draft and add content with Copilot in Word. Microsoft Support. https://support.microsoft.com/copilot-word (S)
10. Create a new presentation with Copilot in PowerPoint (Word Styles, 24 MB). Microsoft Support. https://support.microsoft.com/en-us/copilot-powerpoint (S)
11. Microsoft Prompt Gallery in Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-prompt-gallery (S)
12. Schedule your most used Copilot prompts (Scheduled tasks in Task Hub). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/schedule-your-most-used-copilot-prompts (S)
13. Unlock your productivity: our top 10 tips for using Microsoft 365 Copilot every day (June 2025). Microsoft Inside Track. https://www.microsoft.com/insidetrack/blog/unlock-your-productivity-here-are-our-top-10-tips-for-using-microsoft-365-copilot-every-day (S)

# Editorial notes

Unit 3 of the course "Copilot Productivity Professional" (course id `copilot-productivity-professional`). Videos of the unit: H3N2ZGDpo8Y ("Microsoft Copilot Prompts That Save Time on Email and Meetings") and UC3B8GTUmy8 ("Advanced Microsoft 365 Copilot Prompting Techniques"). Source material: big article how-to-use-microsoft-365-copilot.md, unit 3 section; all claims re-verified online today.

**Video statements flagged in the text:** the "barely 10 percent of Copilot's potential" claim in H3N2ZGDpo8Y has no source (called a hook); the GPT-5 section in UC3B8GTUmy8 is dated, model choice is now "Auto" [3]. The video's reference to Microsoft Graph applies only to the Premium license.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the brief. Main keyword "Copilot prompt examples" chosen over "Copilot prompts that save time" (clearer search intent, more demand); the unit title phrase stays in H1 and meta title.
- Re-verified today: four elements and tips [1], "clear goal" and varying results [2], three experiences and Auto [3], ungrounded content quote [4], Summary by Copilot with citations [5], Coaching quote [6], transcript requirement, example prompts and recap licensing [7], Excel modes incl. "Allow editing" label and Edit default [8], Word "/" [9], PowerPoint Styles and 24 MB [10], Prompt Gallery areas and admin export [11], Scheduled tasks rename, three ways to create, surfaces, Inactive section, Home rollout note [12], Inside Track quote [13].
- Not used: Power User Tips (Microsoft Mechanics) page body could not be read.
- Internal links: course page (3x), units 1, 2, 4, 5, 6, 9; entity copilot-prompt-gallery (data/entities.json); blog posts copilot-prompt-management-strategies-best-practices-and-governance, copilot-prompts-for-outlook-and-teams-meetings, complete-guide-to-copilot-prompts-for-excel (found in data/sidebar_related.json). Unit articles 1, 2, 4, 5, 6, 9 may not be live yet; check before publishing.
- No exam codes, no em dashes, no YouTube links.
- Open: Scheduled tasks surfaces and the Home rollout may change; re-check in Q1 2027.

### Round A: fact check 2026-12-04

- Re-opened [1], [3], [5], [8], [10], [11], [12] and checked [4] via unit 4's sources. Confirmed: four elements and tips [1]; Auto routing to quick-response or deeper-reasoning model [3]; Summary by Copilot / Summarize with numbered citations [5]; Excel icon lower right, Allow editing default, Plan, Chat only quote [8]; PowerPoint Styles, 24 MB guideline, org template [10]; Prompt Gallery definition, areas, admin tracking and export [11]; Scheduled tasks rename, license, three ways to create, Scheduled tab, Inactive, web and desktop only, Home note [12].
- Fixed: source [3] URL replaced with the canonical page (learn.microsoft.com/en-us/copilot/plan/copilot-overview), same as unit 1.
- No wrong claims found. Word count H1 to end of conclusion: 3791.

### Round B: critic/SEO/expert 2026-12-04

- Added previous (unit 2) and next (unit 4) links to "About this unit" and aligned its wording with the other units.
- Search intent answered in the short answer; keyword in H1, intro and three H2s; meta title 46 and description 146 characters; FAQ 7 questions; course page linked 3 times.
- Expert read: no wrong claims found; Round A corrections kept.
- Word count H1 to end of conclusion: 3795.
