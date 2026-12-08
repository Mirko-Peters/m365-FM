# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot in Microsoft Forms, Places and Knowledge (2026) (55 characters) |
| Meta description | Use Copilot in Microsoft Forms to draft surveys and read results, plan office days with Places, and turn old Viva Topics work into SharePoint knowledge. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-forms-places-copilot/` |
| Main keyword | Copilot in Microsoft Forms |
| Search intent | Practical how-to: "how do I create and analyze a survey with Copilot in Forms, and what do I need?" Secondary intents served in the same unit: what Microsoft Places does and which license covers it, and what replaced Viva Topics for knowledge. Audience: team leads, HR and facilities staff, Copilot champions |
| Secondary keywords | Copilot Forms survey, Copilot summarize Forms responses, Surveys agent retirement, Copilot in Forms license, Microsoft Places licensing 2026, Places desk booking license, Teams Shared Space license, Viva Topics replacement, SharePoint knowledge for Copilot |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,773 (`wc -w`, H1 to end of "Conclusion and next steps", after round B) |
| Language version | US English (`en-US`) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot in Microsoft Forms create survey summarize responses". NEURONwriter was not used.

| Page | approx. words | What it covers | Gaps |
|---|---|---|---|
| support.microsoft.com "Welcome to Copilot in Forms" | 700 | Draft, refine, summarize responses; license note; steps | No survey design advice, no checking of summaries, no link to the Surveys agent retirement |
| support.microsoft.com "Frequently asked questions about Copilot in Forms" | 800 | License, no web search, accuracy warning, employment restriction | FAQ format only, no workflow |
| support.microsoft.com "Get started with Surveys Agent" | 600 | The separate Surveys agent in Copilot | Page itself says the agent was retired in July and August 2026; still ranks high |
| windowscentral.com "Microsoft Forms just gave me another reason to prefer it over Google Forms" (July 9, 2026) | 500 | New chat in Forms: suggestions, analysis, thank-you messages, close dates, basic branching | No limits, no employment restriction, no advice on verifying summaries, no Surveys agent retirement |
| campustechnology.com (July 13, 2026) | news | Copilot chat in Forms rolling out to commercial Copilot licenses | News only |
| techcommunity.microsoft.com Forms blog posts (2024 to 2026) | 600 to 1,200 | Announcements | Several describe features that have since changed |

**Gaps this article fills:** No ranking page shows the whole loop from a clear purpose to a checked survey, then to a summary you verify before acting on it. None connects the Surveys agent retirement with the new Copilot chat in Forms in one place. None of them puts Forms next to the other two topics of this course unit: Microsoft Places with its April 2026 licensing change, and what to do with knowledge after Viva Topics. This article adds a six-step survey method, prompt patterns, a worked example, a Places readiness checklist with the current license split, a knowledge curation routine for SharePoint, common mistakes, licensing as of December 2026 and FAQs.

---

# Copilot in Microsoft Forms, Places and Knowledge: Turn Scattered Input into Data

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** With a Microsoft 365 Copilot license, Copilot in Forms drafts a complete survey from your purpose, suggests improvements and summarizes key findings once responses arrive [1][2]. Open a new form, describe what you want, select Generate, then use the Copilot button in the lower-right corner to refine it. Review every question and read a sample of open answers yourself, because Copilot does not search the web and can produce content that sounds right but is wrong [2]. The same idea applies to Microsoft Places and to knowledge pages: structured input gives better answers.

> **Key takeaways**
> - Copilot in Forms needs a Microsoft 365 account and a Copilot license. It drafts, refines and analyzes surveys and quizzes [1][2].
> - The separate Surveys agent was formally retired in July and August 2026. Microsoft points users to the Copilot experience inside Forms instead [4].
> - Microsoft rules out Copilot in Forms for "employment-related situations such as evaluating performance" [2].
> - Microsoft Places brings work plans, room and desk booking and occupancy insights into Teams and Outlook. Since April 1, 2026, the Places app comes with most user licenses, but desk booking, auto-release and occupancy reports need a space license, for desks a Teams Shared Space license [5][7][8].
> - Viva Topics was retired in February 2025. Microsoft recommends publishing knowledge in SharePoint so that Microsoft Search and Copilot can use it [11].

> **About this unit:** This is unit 8 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 7 explained [where shared work should live](https://www.m365.fm/learn/course/copilot-productivity-professional/loop-vs-sharepoint-vs-teams/). This unit covers surveys, office planning and knowledge. Unit 9 continues with [connecting your own data to Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/connect-your-data-to-copilot/).

## One idea behind three tools

Surveys, office booking and knowledge pages look unrelated. They share one idea: each turns scattered information into structured data.

- A **form** replaces fifty emails with one table of answers.
- **Places** replaces "who is in tomorrow?" chats with work plans and bookings that sit in the calendar.
- A **curated knowledge page** replaces ten half-correct documents with one answer that has an owner.

Copilot works better on structured data with a clear owner. That is why these three topics belong in a Copilot course. This unit has three videos: "Microsoft Forms Simply Explained", "Microsoft Places Simply Explained" and a video on curating Viva Topics. The third one describes a product that no longer exists. We use its curation method and apply it to SharePoint.

## What Copilot in Microsoft Forms can do

The first video of this unit describes Forms as the survey and quiz editor you already own. It runs in any browser, needs no installation and turns a blank page into a survey, a poll or a quiz. Its most useful point: Forms is less a survey tool than a channel for answers. Responses land in a table that updates itself, and a Power Automate flow can take over the follow-up, so nobody has to type anything twice. Our guide to [Forms and Power Automate](https://www.m365.fm/community/u/mirko-p/blog/microsoft-forms-power-automate-integration-guide/) shows that part step by step.

Copilot adds three things on top, according to Microsoft [1]:

1. **Draft.** "Copilot in Forms can generate a complete survey based on your purpose and objective": title, description and questions from one prompt.
2. **Refine.** You can ask for changes, adjust the tone, and change settings such as anonymity.
3. **Analyze.** After responses arrive, "Copilot provides a summary of key findings and actionable insights," and you can ask follow-up questions about the data.

In July 2026 Microsoft expanded the chat in Forms. Opening the chat pane grounds Copilot in the current form, and the update added basic branching logic, custom thank-you messages, closing dates and follow-up questions about results [6]. Some complex branching scenarios were not supported at launch, so check any branching Copilot sets up before you send the form.

### Where to find it

In Forms, with a work account [1]:

1. Start a new form or quiz from scratch.
2. Describe what you want, or pick a suggested prompt, and select **Generate**.
3. Refine the draft, then keep it and continue with Copilot.
4. Open the Copilot button in the lower-right corner to chat about the form.
5. To analyze results, go to **View responses** and open Copilot.

You can also start in the Microsoft Copilot app. Open **Create**, choose **Create a form** (or **More** and then **Form**), describe the form and add source material with **+ Add a file**, for example a Word document with your questions or a PowerPoint deck from a training session [3]. With a work or school account, this feature requires a Copilot subscription [3].

### What happened to the Surveys agent

For a while, Microsoft offered a separate **Surveys agent** in Copilot that created surveys, suggested a distribution plan, sent reminders through Outlook and exported results to Excel [4]. Microsoft retired it. Its own help page now says: "In July and August 2026, Surveys agent will be formally retired," and points users to the integrated Copilot experience in Forms [4]. In Forms, that experience opens from the "Copilot dynamic action button in the lower-right corner" [1].

If your internal training material, or an older video, tells people to install the Surveys agent, update it. Point users to the Copilot button inside Forms instead.

## Build a survey with Copilot in six steps

Copilot drafts quickly. A quick draft is not the same as a good survey. These six steps are our recommended method.

1. **Write the purpose in one sentence.** "Find out why field staff submit expenses late." If you cannot write this sentence, you are not ready for a survey.
2. **Prompt with audience and constraints.** For example: "Create a 10-question feedback survey about the new expense process. Audience: field staff who travel weekly. Mix rating scales with two open questions. Keep each question under 15 words. Make it anonymous."
3. **Delete every question you would not act on.** Ask of each question: "If 70 percent answer X, what will we do?" No answer means no question.
4. **Remove leading and double questions.** "How much do you like the new process?" assumes people like it. "How easy is it to submit travel costs and receipts?" asks two things. Rewrite neutrally and split.
5. **Test the form on a phone.** Field staff will fill it in on a phone. Long matrix questions break there.
6. **After responses arrive, ask Copilot for a summary, then read a sample yourself.** Read at least twenty open answers before you present the summary. Copilot "may also generate content that sounds convincing but is incomplete, inaccurate, or inappropriate" [2].

### Prompt patterns that work in Forms

| Goal | Prompt |
|---|---|
| First draft | "Create an 8-question survey about [topic] for [audience]. Two rating questions, one ranking question, one open question about the biggest problem." |
| Tighter wording | "Rewrite all questions in plain language, under 12 words each, and remove any question that suggests an answer." |
| Quiz from material | In the Copilot app: attach the training deck and ask, "Create a 10-question quiz on the key rules in this deck. One correct answer each, with a short explanation." [3] |
| Settings | "Make the survey anonymous, add a closing date of Friday, and add a thank-you message that says results will be shared in two weeks." [1][6] |
| Analysis | "Which three themes appear most often in the open answers? Give one example answer for each." |
| Comparison | "Compare average ratings between respondents who chose Region North and Region South." |

Generated quiz content needs extra care. Copilot in Forms "does not search online for additional data and only uses the data it's been trained on" [2]. A quiz on current rules, prices or product versions can quote outdated facts. Check each correct answer against your source.

### What the Forms video adds

The Forms video is useful beyond Copilot. It explains the difference between a survey (collects opinions) and a quiz (checks knowledge), shows quiz mode with points and feedback per answer, and explains branching: the form shows different questions depending on earlier answers. Its key branching rule is worth remembering: branching only goes forward. If you branch back to an earlier question, people jump to the end of the form. That rule matters even more now that Copilot can set up basic branching for you [6]. For Forms inside Teams (polls in meetings, quick surveys in a channel), see our post [How to create and use Microsoft Forms in Teams](https://www.m365.fm/community/u/mirko-p/blog/use-microsoft-forms-in-teams-polls-surveys-quizzes/).

## Worked example: an onboarding survey from question to decision

**Situation.** A service team wants to know why customers rate onboarding lower than last year. The team lead has a Copilot license.

1. **Purpose.** "Find the onboarding step that frustrates new customers most."
2. **Draft.** In Forms she prompts: "Create an 8-question survey about our onboarding. Audience: customers in their first 60 days. Two rating questions, one question about the slowest step, one open question about what we should change." Copilot drafts a title, description and questions [1].
3. **Clean-up.** She deletes two questions nobody would act on and rewrites "How helpful was our excellent onboarding team?" as "How would you rate the support from the onboarding team?" She asks Copilot to make the survey anonymous and add a closing date in two weeks [1][6].
4. **Responses.** After two weeks, 140 answers are in. She opens **View responses**, then Copilot, and asks for key findings [1]. Copilot reports that ratings drop at the data import step.
5. **Her own check.** She reads 25 open answers. Most mention the import step, which confirms the summary. Two themes are missing: customers in one region never received the welcome email, and several mention a confusing invoice. Neither showed up in the summary because few people mentioned them.
6. **Decision and record.** She writes a one-page summary with the numbers, the import problem, the two extra findings and three proposed changes. The final version goes into the team's SharePoint site, not a chat (see [unit 7](https://www.m365.fm/learn/course/copilot-productivity-professional/loop-vs-sharepoint-vs-teams/)).

**What would break it:** presenting the AI summary as the whole truth. The missing welcome email affected a whole region. It was the cheapest problem to fix and the summary did not name it.

## Microsoft Places: plan office days and book space

The second video of this unit opens with a scene many hybrid workers know: you drive to the office and half your team is at home. Microsoft describes Places as "an AI-powered workplace app that supports flexible work" that helps people connect in person and helps organizations optimize space "through occupancy and utilization insights" [7]. Its features are embedded in Teams and Outlook, so people use them in their normal workflow, and it adds individual desk booking to Microsoft 365 [7].

The video walks through four areas:

| Area | What it does | Who uses it |
|---|---|---|
| Work plans | Show which days you plan to be in the office, so colleagues can align | Everyone |
| Room and desk booking | Find rooms with details and photos; book desks on a map | Everyone |
| Check-in and Nearby | Confirm you are on site; see who is nearby (sharing location stays optional) | Everyone |
| Analytics | Compare planned and actual attendance; see which rooms and desks are used | Facilities and workplace teams |

Microsoft's product page adds that you can "ask Copilot to manage your bookings" and gain insights on "the desks and rooms that are used most" [10].

### Places licensing as of December 2026

Licensing changed in 2026, so be careful with older videos, including parts of the one in this unit that assume a premium license for most features. From April 1, 2026, "individual desk booking shifts from a per-user to a per-space licensing model" [5][8]:

| Feature | License needed |
|---|---|
| Places app, Places Finder and Places Explorer | Core features in the supported plans, such as Microsoft 365 Business Basic, Standard and Premium, E1, E3, E5, F1, F3 and Teams Enterprise [5] |
| Individual desk booking | Each desk needs a Teams Shared Space license (Shared Space or Shared Space - Single) [5][9] |
| Occupancy reports for rooms and desks | Need a space license; other analytics features need no extra license [5] |
| Auto-release | Needs a space license: Teams Rooms or Shared Space for rooms, Shared Space for desks [5] |

Each paid Teams Shared Space license comes with three free Shared Space - Single licenses, so one paid license covers four desks [9]. Customers with active Teams Premium subscriptions keep the premium desk features until renewal [5]. Microsoft's product page shows prices for the relevant Teams plans; check it with your licensing partner before you budget [10].

### Places readiness checklist

"Most Places features depend on a fully established hierarchy of buildings, floors, rooms, workspaces, and desks" [7]. That makes Places a facilities and IT project before it is a user feature. Our recommended checklist:

- [ ] Buildings, floors, rooms and desks exist with correct, consistent names
- [ ] Room and desk resources are linked to the right floor and building
- [ ] A named owner keeps the hierarchy current after moves and refurbishments
- [ ] You know which desks need Shared Space coverage for booking [9]
- [ ] You decided which analytics questions you will actually use for space decisions
- [ ] Employees know that location sharing is optional and how it works

If the hierarchy is wrong, Copilot will book the wrong room with confidence. Clean data first. Our post on [integrating Teams, Outlook and Places](https://www.m365.fm/community/u/mirko-p/blog/streamlining-your-m365-workflow-integrating-microsoft-teams-outlook-and-places/) shows the user side in more detail.

## Knowledge after Viva Topics

The third video of this unit shows how to curate Viva Topics: review AI-detected topics in the first week, prioritize with search analytics and subject matter experts, triage topics (approve, edit, merge, reject), merge duplicates such as two unrelated projects called "Falcon", and build topic cards with pinned files and contacts.

**This product is gone.** Microsoft retired Viva Topics in February 2025 to "focus our efforts on building AI-powered knowledge experiences in Copilot" [11]. Topic pages that users had published became standard SharePoint pages. AI-suggested topics no longer appear as topic pages [11]. Microsoft's recommendation: "use SharePoint to publish and organize knowledge that can be discovered via Microsoft Search and leveraged via Microsoft Copilot across Microsoft 365" [11].

The video's method still works. The same problem that Viva Topics tried to solve, scattered and duplicated knowledge, now shows up directly in Copilot answers. Copilot only uses what the asking person can open [12], and it cannot tell which of two similar pages is current.

### The knowledge curation routine for SharePoint

Apply the old topic-curation steps to SharePoint pages. This is our recommended routine:

1. **Pick the 20 questions people ask most.** Use helpdesk tickets, onboarding questions and what new colleagues ask in chats: "How do I book travel?", "Who approves purchase orders?", "Where is the brand template?"
2. **Give each question one canonical page with an owner.** One page per question, not one per department.
3. **Merge duplicates.** This is the "Falcon" lesson from the video. Two pages about the same process produce mixed answers. Keep one, link or redirect from the other, then delete or archive it.
4. **Write for retrieval.** Put the answer in the first paragraph. Use the words people search with, not internal project names. Add a "Last reviewed" date and the owner's name.
5. **Pin the right resources.** The video's topic cards pinned files, links and contacts. On a SharePoint page, add the current template, the form and the contact person directly below the answer.
6. **Retire stale content.** Move old pages to an archive site, or delete them. Content that should not shape answers should not sit next to the canonical page.
7. **Test with Copilot.** Ask each of the 20 questions in Copilot Chat and check that the answer cites the canonical page. If it cites something else, fix the content, not the prompt.

This routine needs no extra license and no developer, and it improves answers for everyone who can read the pages. It is also the groundwork for the [SharePoint agents](https://www.m365.fm/learn/course/copilot-productivity-professional/sharepoint-agents/) covered in unit 13, which answer from the content of a site. An agent built on a messy site gives messy answers.

### A simple knowledge page template

| Block | Content |
|---|---|
| Title | The question, in users' words: "How do I book a business trip?" |
| Answer | Two to four sentences with the direct answer |
| Steps | Numbered steps with links to the tool or form |
| Resources | Current template, policy document, contact person |
| Owner and review date | "Owner: Travel team, J. Doe. Last reviewed: December 2026" |
| Related questions | Links to two or three canonical pages nearby |

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Sending the Copilot draft unchanged | Drafts include questions nobody will act on and some leading wording | Apply steps 3 and 4 of the survey method |
| Treating the response summary as complete | Summaries miss rare but important themes [2] | Read at least twenty open answers yourself |
| Using Copilot-made quizzes to rate employees | Microsoft rules out employment-related uses such as evaluating performance [2] | Use quizzes for learning checks, not ratings |
| Trusting quiz answers on current facts | Copilot in Forms does not search the web [2] | Check each correct answer against your source |
| Still pointing users to the Surveys agent | Retired in July and August 2026 [4] | Use the Copilot button in Forms |
| Planning a Places rollout from an old demo | Desk booking, auto-release and occupancy reports now need space licenses [5] | Map features to licenses first |
| Rolling out Places before the building data is clean | Most features depend on the hierarchy [7] | Run the readiness checklist |
| Looking for a Viva Topics replacement product | Microsoft points to SharePoint pages, Search and Copilot [11] | Run the curation routine |

## Limits and licensing (as of December 2026)

- **Copilot in Forms:** requires a Microsoft 365 account and a Copilot license; the chat experience is limited to commercial Copilot-licensed users. Consumer users get a refinement bar instead [1][2].
- **Create a form in the Copilot app:** requires a Copilot subscription for work or school accounts [3].
- **No web search:** Copilot in Forms uses only its training data, not online data [2].
- **Input and frequency limits** exist "to avoid abusing the system" [2]. Microsoft does not publish the numbers.
- **Employment use:** not for "employment-related situations such as evaluating performance" [2].
- **Surveys agent:** formally retired in July and August 2026 [4].
- **Microsoft Places:** the Places app, Places Finder and Places Explorer are core features of most Microsoft 365 and Teams plans; desk booking, auto-release and occupancy reports need a space license per desk or room [5][9].
- **Viva Topics:** retired February 2025; published topic pages remain as SharePoint pages [11].
- **Copilot and knowledge pages:** Copilot only surfaces content the user has at least view permission for [12].

## FAQ

### How do I use Copilot in Microsoft Forms?

Start a new form or quiz in Forms, describe what you want or pick a suggested prompt, and select Generate. Refine the draft, then use the Copilot button in the lower-right corner to chat about changes. For results, open View responses and then Copilot [1].

### Can Copilot summarize Microsoft Forms responses?

Yes. Under View responses, Copilot gives "a summary of key findings and actionable insights," and you can ask follow-up questions [1]. Read a sample of open answers yourself before you act, because summaries can be incomplete [2].

### Do I need a Copilot license for Copilot in Forms?

Yes. Microsoft says you need a Microsoft 365 account and a Copilot license, and the chat experience is limited to commercial Copilot-licensed users, as of December 2026 [1][2]. Forms itself works without Copilot.

### What happened to the Surveys agent in Copilot?

Microsoft retired it. Its help page says the agent was formally retired in July and August 2026 and points users to the integrated Copilot experience in Forms, which opens from the Copilot button in the lower-right corner [1][4].

### Is Microsoft Places free with Microsoft 365?

Partly. Since April 1, 2026, the Places app, Places Finder and Places Explorer are core features of plans such as E3, E5 and the Business plans. Desk booking, auto-release and occupancy reports need a space license, for desks a Teams Shared Space license [5][9].

### What replaced Viva Topics?

No single product. Microsoft retired Viva Topics in February 2025 and recommends publishing and organizing knowledge in SharePoint so Microsoft Search can find it and Copilot can use it. Published topic pages became standard SharePoint pages [11].

### Can I use Copilot in Forms for employee performance reviews?

No. Microsoft's FAQ says Copilot in Forms must not be used for "employment-related situations such as evaluating performance" [2].

## Conclusion and next steps

Forms, Places and knowledge pages solve the same problem in three places: they turn scattered input into structured data with an owner. Copilot speeds up each step, from the first survey draft to the room booking to the knowledge answer. It does not replace the judgment about which question to ask, which data is correct and which page is final.

**Do this week:**

1. Build one survey with Copilot in Forms and delete every question you would not act on.
2. Read twenty open answers of your last survey and compare them with Copilot's summary.
3. Replace any Surveys agent instructions in your training material.
4. If your organization uses Places, check which desks have Shared Space coverage.
5. List your team's top 20 questions and give each one a canonical SharePoint page with an owner.

Next, unit 9 shows how to [connect data from outside Microsoft 365 to Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/connect-your-data-to-copilot/). To follow the whole path with videos, a final test and a certificate, go to the [Copilot Productivity Professional course page](https://www.m365.fm/learn/course/copilot-productivity-professional/). For better prompts in every app, revisit unit 3, [Copilot prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. He writes about Copilot, SharePoint, Teams and the everyday tools that decide whether Microsoft 365 works in practice.

# Sources

1. Welcome to Copilot in Forms (updated November 18, 2026). Microsoft Support. https://support.microsoft.com/en-us/forms/welcome-to-copilot-in-forms (S)
2. Frequently asked questions about Copilot in Forms. Microsoft Support. https://support.microsoft.com/en-us/forms/frequently-asked-questions-about-copilot-in-forms (S)
3. Create forms quickly with the Microsoft Copilot app (published October 1, 2026; updated November 18, 2026). Microsoft Support. https://support.microsoft.com/en-US/microsoft-365-copilot/create-forms-quickly-with-the-microsoft-365-copilot-app (S)
4. Get started with Surveys Agent in Microsoft Copilot. Microsoft Support. https://support.microsoft.com/en-us/forms/get-started-with-surveys-agent-in-microsoft-365-copilot (S)
5. License requirements: Microsoft Places (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/places/what-is-places/license-requirements (S)
6. Evolving the Copilot experience in Microsoft Forms (July 7, 2026). Microsoft Forms Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoftformsblog/evolving-the-copilot-experience-in-microsoft-forms/4534667 (S)
7. Microsoft Places overview (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/places/places-overview (S)
8. Licensing updates extend access to advanced capabilities in Microsoft Teams (published January 22, 2026; updated April 8, 2026). Microsoft Teams Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/t5/microsoft-teams-blog/licensing-updates-extend-access-to-advanced-capabilities-in/ba-p/4488312 (S)
9. Buy and set up Microsoft Teams Shared Space licenses for desks (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/places/what-is-places/buy-set-up-teams-shared-space-licenses-desks (S)
10. Microsoft Places (product page and FAQ). Microsoft. https://www.microsoft.com/en-us/microsoft-places (S)
11. Frequently asked questions about changes coming to Topics (last updated April 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/topics/topics-changes-faq (S)
12. Data, privacy, and security for Microsoft 365 Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (S)

All sources opened on December 4, 2026.

# Editorial notes

- Videos of this unit: uiooCAvu_zo "Microsoft Forms Simply Explained" (13:27; no Copilot features shown, still accurate on Forms basics; its feature details such as the 90-character title or 200 options were not re-verified and are not repeated), HucrS2MAUHk "Microsoft Places Simply Explained" (10:58; parts assume the pre-April-2026 premium licensing, flagged in the text), lnA-DiS1RSk on Viva Topics curation (15:16; product retired February 2025, flagged; method applied to SharePoint).
- Not repeated from the videos: unsourced time-saving numbers in the Places video.
- New compared with the course guide article: the Surveys agent retirement [4], the mid-2026 Forms chat update [6], the Copilot app Create entry point [3], and the detailed Places license split [9]. The guide article's Unit 8 should mention the Surveys agent retirement and the Shared Space wording.
- Round A replaced the two mc.merill.net Message center mirrors and the Campus Technology article with Microsoft pages: [5] and [9] (Places licensing, Microsoft Learn) and [6] (Forms blog). The microsoft.com Places page [10] shows Teams plan prices; we do not quote them because the page did not map them clearly to Places features.
- Practical guidance without a source is our recommendation and worded as such: the six-step survey method, prompt patterns (except the cited settings and file upload), the worked example, the Places readiness checklist (except the hierarchy quote [7]), the knowledge curation routine and the page template.
- Volatile facts to recheck monthly: Surveys agent retirement wording [4], Forms chat features and branching support [1][6], Places licensing [5][8][9], Copilot license wording [1][2][3].
- Internal links verified in data/sidebar_related.json (three blog posts) and the course unit list (units 3, 7, 9, 13).

## Review log

### Round 1: draft 2026-12-04

- Draft written from the course guide's Unit 8 section and worked example 2, the three video summaries and the Forms transcript, and twelve sources opened on December 4, 2026.
- Main keyword "Copilot in Microsoft Forms" in meta title, H1, short answer, an H2 and the first FAQ.
- Links: course page twice in the body (About box, conclusion), previous unit 7 (About box, worked example reference), next unit 9 (About box, conclusion), plus units 3 and 13; three blog posts.
- `wc -w` H1 to end of conclusion: 3805.

### Round A: fact check 2026-12-04

- Re-opened [1] (license, Generate, Copilot dynamic action button, View responses, commercial-only chat, consumer refinement bar) and [4].
- Replaced third-party sources: [5] MC1421920 via mc.merill.net is now Microsoft Learn "License requirements: Microsoft Places"; [9] MC1235124 via mc.merill.net is now Microsoft Learn "Buy and set up Microsoft Teams Shared Space licenses for desks"; [6] Campus Technology is now the Microsoft Forms Blog post "Evolving the Copilot experience in Microsoft Forms" (July 7, 2026), which confirms grounding in the form, basic branching, thank-you messages, close dates, follow-up analysis and the complex-branching limit.
- Surveys agent: no Microsoft page confirms "removed for new users August 31, 2026" or "existing users lose access by end of December 2026". Rewritten to Microsoft's own wording on [4]: "In July and August 2026, Surveys agent will be formally retired", pointing to Copilot in Forms.
- Places: plan list corrected to the core-feature plans on [5]; "uncovered desks appear unavailable" removed (not on Microsoft pages); analytics narrowed to occupancy reports (other analytics need no extra license); auto-release per space type; four desks per paid license now sourced to [9]; Teams Premium transition reworded ("until renewal").
- `wc -w` H1 to end of conclusion: 3773.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the how-to intent with steps and license before the first H2.
- SEO: meta description 152 characters (count corrected); keyword in H1, short answer and an H2; 7 FAQs; course page linked twice; prev unit 7 and next unit 9 links correct.
- No factual changes; Surveys agent retirement (July and August 2026) and Places licensing from round A kept.
- `wc -w` H1 to end of conclusion: 3773.
