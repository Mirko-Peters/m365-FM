# SEO metadata

| Field | Value |
|---|---|
| Meta title | How to Use Microsoft 365 Copilot: Licenses, Prompts, Data (57 characters; alternative: "Microsoft 365 Copilot Guide: Licenses, Prompts and Data", 55 characters) |
| Meta description | Learn how to use Microsoft 365 Copilot at work: check your license, write better prompts, use it in Outlook, Teams, Word and Excel, and prepare your data. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/how-to-use-microsoft-365-copilot/` (English only). Course page: https://www.m365.fm/learn/course/copilot-productivity-professional/. Article 2 (units 11 to 20): https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/ |
| Main keyword | how to use Microsoft 365 Copilot (variants: Microsoft 365 Copilot guide, how to use Copilot at work, Microsoft 365 Copilot tutorial) |
| Secondary keywords | Microsoft 365 Copilot, Copilot Chat vs Microsoft 365 Copilot, Microsoft 365 Copilot license, Copilot prompts, Copilot prompt examples, Copilot in Teams meetings, Copilot in Teams chat, Copilot in Outlook, Copilot in Excel, Copilot in Word, Copilot in PowerPoint, Copilot Pages, Copilot Notebooks, Researcher agent, Analyst agent, Copilot Cowork, Autopilot (formerly Scout), Microsoft Loop, Copilot in Forms, Microsoft Places, Copilot connectors, Fabric data agent, Copilot oversharing, Copilot permissions |
| Search intent | Informational and practical ("how do I use it, what can it do, what do I need"). Secondary: commercial investigation (which license) and training intent (free course, certificate). Audience: knowledge workers who just got Copilot, team leads, Copilot champions, and Microsoft 365 admins who prepare their data. Agent, Cowork-in-practice, privacy, ROI and rollout intent is served by article 2 |
| Target word count | 9,000 to 12,000 words (longest English competitor found on google.com: about 3,000 words). Actual H1 to end of "Conclusion and first steps" incl. tables, glossary and FAQ (`wc -w`): 12098 (round 6; round 4 draft 11980; old single article 11,987) |
| Language version | US English (`en-US`). No German version yet: self-referencing canonical, no hreflang pair |

# Competitive analysis (google.com SERP, December 2026)

Analyzed on December 4, 2026: English results for "how to use Microsoft 365 Copilot", "Microsoft 365 Copilot guide" and "Microsoft 365 Copilot tutorial 2026". NEURONwriter was not available (monthly analysis quota used up), so the SERP was taken from web search results and each page was fetched and read. Word counts are estimates of the main text without navigation, footer and promotional blocks.

| Page (URL) | approx. words | Strengths | Gaps |
|---|---|---|---|
| netguru.com/blog/how-to-use-microsoft-copilot | 3,000 | updated December 3, 2026; prompting principles, role examples, pitfalls, adoption tips, Copilot vs ChatGPT | does not separate Copilot Chat from the paid license; says Copilot is "available in most Business and Enterprise plans"; no Cowork, no FAQ, no sources |
| blog.udemy.com/complete-guide-microsoft-copilot-now/ | 3,000 | app-by-app sections (Word, Excel, PowerPoint, Outlook, Teams), version comparison | dated ("Bing Chat", GPT-4, features "in preview"); contradictory Teams transcription advice; unsourced "20 to 25%" productivity claim; course promotion |
| coursiv.io/blog/how-to-use-copilot | 2,500 | workflow use cases, decision framework for teams, four FAQs | no Copilot Chat tier, no Cowork; time-savings arithmetic without source |
| dev.to (techsifted) "How to use Microsoft Copilot: the practical guide for 2026" | 2,000–2,200 | clear account of the naming confusion, consumer vs work versions, sample prompts | mostly consumer Copilot and Copilot Pro; no data protection section |
| systoolsgroup.com/how-to/use-microsoft-365-copilot/ | 1,800–2,200 | installation steps, app use cases, a four-part prompt framework, troubleshooting, five FAQs | claims Copilot is included in Business and E3/E5 plans; thin on data security; vendor promotion |
| cbtnuggets.com/blog/.../how-to-use-microsoft-copilot | 1,600–1,900 | prompt techniques (zero/one/few-shot), course outline | course landing page; excludes licensing and admin topics by design |
| techtarget.com "How to enable Copilot in Microsoft 365" | 1,500–1,800 | admin view: requirements, license assignment, oversharing, semantic index, enablement checklist | no prompting, no Copilot Chat tier, possibly outdated Windows 10 statement, no FAQ |
| microsoft.com "A welcome guide to Microsoft 365 Copilot" (copilot-adoption-guide) | 1,000–1,200 unique | official; topic cards on access, apps, agents, Notebooks, security, training | a hub of short cards linking out; no worked examples, no limits, no critique |
| microsoft.com "Top 10 things to try first" | about 750 | current names (Work IQ, Auto, Home, Cowork, Code, Autopilot), prices by segment | marketing page; no how-to |

**Questions people ask (collected from the pages above, Microsoft's FAQ pages and the course comments):** Is Copilot free in Outlook and Word? What is the difference between Copilot Chat and Microsoft 365 Copilot? How much does Microsoft 365 Copilot cost? Can Copilot see all my files? Does Copilot use my data to train the AI? How do I write a good Copilot prompt? Can Copilot summarize a Teams meeting without recording it? Can people without a license use Copilot in Teams? What is the difference between Pages and Notebooks? What is Copilot Cowork? What happened to Microsoft Scout? How do I connect Copilot to Salesforce or SAP? Why does Copilot give wrong answers? How long does it take to learn Copilot?

**How this article beats the competition:** None of the pages above separates the three Copilot license experiences correctly, and several still claim that Copilot is included in E3 or Business plans. None explains Cowork and Autopilot (formerly Scout) as layers, where Loop, Pages and Notebooks content is stored, or what a synced vs federated connector means for permissions. This guide follows units 1 to 10 of the free m365.fm course, one H2 per unit, and adds what the competitors leave out: a two-minute license test, the Teams meeting policy matrix plus chat and group-chat behavior, Excel's Edit, Plan and Chat only modes, prompt chains for Outlook, Excel, Word and PowerPoint, 12 templates, an Eisenhower routine and digital-debt rules, a storage table for Loop and Pages, a first-connector plan, a Fabric data agent start, a permissions review, three worked examples, a glossary and 12 FAQs. Agents, Cowork in practice, MCP, privacy, ROI and rollout go to article 2, which this guide links where those topics come up. Every product claim cites Microsoft documentation checked in December 2026.

---

# How to Use Microsoft 365 Copilot: Licenses, Prompts, Apps and Your Own Data

*Updated: December 2026 · Reading time: about 45 minutes (quick start: short answer, "Key takeaways" and Unit 3)*

> **Short answer:** To use Microsoft 365 Copilot, sign in with your work account, open Copilot in the Microsoft Copilot app, Outlook, Teams, Word, Excel or PowerPoint, and describe the outcome you want with a goal, context, sources and expectations. Check every answer against its sources. Copilot Chat is included with eligible Microsoft 365 plans. Copilot that reads your own mail, files and meetings needs the paid add-on license. Even then, it only sees what your permissions allow [1][4][15].

> **Key takeaways**
> - There are three license experiences. Copilot Chat (Basic) is included with eligible Microsoft 365 plans and mainly uses web data. Microsoft 365 Copilot (Basic) adds Copilot inside Word, Excel, PowerPoint and OneNote. Only the paid Microsoft 365 Copilot (Premium) reaches your mail, files, chats and meetings automatically through Microsoft Graph and Work IQ [1].
> - As of December 2026, the paid license costs $30.00 per user per month (annual commitment, paid yearly) in the US. Copilot Business for up to 300 users is listed at $18.00 until December 31, 2026 [3].
> - Chat answers one request at a time. Cowork carries out multi-step work and asks before sensitive actions. Autopilot, previously called Scout, is an always-on agent in preview. Cowork and Autopilot are billed by usage with Copilot Credits [7][9][11].
> - A good prompt names a goal, context, sources and expectations [15]. Work in short rounds and verify the output, because Microsoft itself says Copilot can fabricate content that sounds right [6].
> - Where content lives decides who sees it and what Copilot finds. Pages and Notebooks sit in a personal container; Teams channel files sit in SharePoint [30].
> - Copilot only shows organizational content you can already open [4]. Clean permissions and duplicate files before you blame the model.

> **About the course:** This guide is the written companion to the first half of **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm. The course has 20 learning units with short "Sticky Man" explainer videos, a final test and a certificate from M365.FM. This article covers units 1 to 10: licenses, the AI layers, prompting, the apps and your data. [Article 2](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/) covers units 11 to 20: agents, Cowork in practice, MCP, privacy, agent control, ROI and rollout. The course is our own program. It is not a Microsoft certification and is not affiliated with a Microsoft exam.

## Table of contents

1. [Unit 1: Which Copilot do you have?](#unit-1-which-copilot-do-you-have)
2. [Unit 2: Copilot, Cowork and Autopilot](#unit-2-copilot-cowork-and-autopilot)
3. [Unit 3: Prompts that save time](#unit-3-prompts-that-save-time)
4. [Unit 4: Work smarter, not just faster](#unit-4-work-smarter-not-just-faster)
5. [Unit 5: Copilot in Teams and Designer](#unit-5-copilot-in-teams-and-designer)
6. [Unit 6: Pages and Notebooks](#unit-6-pages-and-notebooks)
7. [Unit 7: Loop, SharePoint or Teams?](#unit-7-loop-sharepoint-or-teams)
8. [Unit 8: Forms, Places and knowledge](#unit-8-forms-places-and-knowledge)
9. [Unit 9: Connect your own data](#unit-9-connect-your-own-data)
10. [Unit 10: Business data and permissions](#unit-10-business-data-and-permissions)
11. [Three worked examples from start to finish](#three-worked-examples-from-start-to-finish)
12. [Common mistakes when using Microsoft 365 Copilot](#common-mistakes-when-using-microsoft-365-copilot)
13. [Limits and honest critique](#limits-and-honest-critique)
14. [Glossary: Copilot terms from A to Z](#glossary-copilot-terms-from-a-to-z)
15. [FAQ: how to use Microsoft 365 Copilot](#faq-how-to-use-microsoft-365-copilot)
16. [Next: article 2 on agents, Cowork and rollout](#next-article-2-on-agents-cowork-and-rollout)
17. [Conclusion and first steps](#conclusion-and-first-steps)

## Unit 1: Which Copilot do you have?

Microsoft 365 Copilot is an AI assistant built into the Microsoft 365 apps you already use. Microsoft describes every Copilot experience as resting on three things: large language models for understanding and writing text, grounding in web data and organizational data (Microsoft Graph and Work IQ), and access scoped by user permissions [1]. Work IQ is Microsoft's name for "the intelligence layer that connects Copilot and agents to your organization's knowledge, context, people, and work" [12].

That definition answers the question most new users have: why does my colleague get a better answer than I do? Usually the colleague has a different license, different permissions or better source files. The model is the same.

### The three Copilot experiences at work

The name "Copilot" covers several products. For a work or school account, Microsoft Learn compares three license experiences plus a usage-based column (as of December 2026) [1]:

| | Copilot Chat (Basic) | Microsoft 365 Copilot (Basic) | Microsoft 365 Copilot (Premium) |
|---|---|---|---|
| What you pay | Included with eligible Microsoft 365 licenses | No add-on license | Microsoft 365 Copilot add-on license |
| Data Copilot uses | Web data; your work content only when you provide it in the prompt | Web data; your work content only when you provide it | Web data and work data through Microsoft Graph and Work IQ, retrieved automatically |
| Copilot in Word, Excel, PowerPoint, OneNote | No | Yes, without the full experience | Full experience |
| Agents | Declarative agents grounded in instructions and public websites; other agents pay-as-you-go | Agents that use web data; pay-as-you-go agents for work data | Agents that use web and work data |
| Admin controls | Basic usage management and reporting | Basic usage management and reporting | Advanced management controls and analytics |

Some features in every column are subject to fair use limits [1]. The fourth column in Microsoft's table covers usage-based billing: with the add-on license and usage-based billing turned on, people get Copilot Cowork, Copilot Code and Autopilot, billed by consumption [1]. Unit 2 explains these layers.

### A two-minute test: which experience do you have?

You do not need to ask IT. Run this test:

1. **Open Copilot** in the Microsoft Copilot app or at the Copilot icon in Outlook or Teams.
2. **Look for the "Work" label and the green shield.** They show that you are signed in with your work account and that enterprise data protection applies [1]. If you see neither, you may be in a personal account. Do not paste work content there.
3. **Ask a question only your mailbox can answer**, for example "What did Dana send me about the budget last week?" If Copilot answers with citations to your mail, you have the Premium experience. If it asks you to attach or paste the mail, you have Copilot Chat.
4. **Open a Word document and look for Copilot.** If it is there but cannot reach other files, you have the Basic in-app experience.
5. **Write down the result.** The rest of this guide marks where a step needs Premium.

In the first video of this unit the narrator says Copilot is "now free" in the apps you use. That is true only for Copilot Chat and the Basic in-app experience. Automatic access to your mail, files and meetings still needs the add-on license [1].

### Prices and license options as of December 2026

Microsoft Learn says Copilot "is available with Microsoft 365 E7 or as an add-on for eligible commercial, US Government, and education subscription plans" [2]. Eligible base plans include Microsoft 365 E3, E5, F1, F3 and the Business plans [2]. Copilot Business is an add-on for organizations with up to 300 users on eligible Business licenses, with an annual commitment [2].

Microsoft's US price page lists [3]:

| Offer | Price (US, per user per month) | Conditions |
|---|---|---|
| Microsoft 365 Copilot (enterprise) | $30.00 paid yearly, or $31.50 paid monthly | Annual commitment; a qualifying Microsoft 365 plan is required |
| Microsoft 365 Copilot Business | $18.00 paid yearly or $18.90 paid monthly (list price from $21.00) | Up to 300 users; discount offered July 1 to December 31, 2026, first year only |
| Microsoft 365 Copilot Chat | Included | No additional cost for Microsoft Entra account users; metered agents need an Azure subscription |

Prices change and differ by country. Confirm eligibility in the Product Terms before purchase [2].

### How Copilot produces an answer

1. **You send a prompt** in an app or in Copilot Chat.
2. **Copilot gathers context.** With the Premium license it searches content you have access to. The semantic index "honors the user identity-based access boundary," so retrieval only touches content the current user may open [4].
3. **Copilot may search the web.** If web search is allowed, Copilot builds a short query of "a few words informed by the user's prompt" and sends it to Bing. It does not send whole files [5].
4. **The language model writes the response**, grounded in what was retrieved, and adds citations where it used sources.
5. **You review and decide.** Microsoft's application card for Copilot states plainly that AI "could potentially generate nonsensical content or fabricate content that might sound reasonable but is factually inaccurate," even when grounded in business data [6].

Step 5 is your job, not an optional extra. Open at least one citation for every answer that feeds a decision.

### Which model is Copilot using?

Microsoft announced GPT-5 for Microsoft 365 Copilot and Copilot Studio on August 7, 2025 [13]. The GPT-5 video in this unit shows faster drafting in Outlook, Word and Excel. That part still holds, but the model name is no longer the point. As of December 2026, you rarely choose a model yourself. Microsoft describes an "Auto" setting that "weighs accuracy, speed and cost on each request to route to the model best suited for the job" [7]. Better models reward clear prompts. They do not replace them.

### Settings that change what Copilot does

The third video of this unit lists settings that admins often miss. Four of them change what users see every day:

| Setting | Who controls it | What it changes |
|---|---|---|
| Web search ("Allow web search in Copilot" in the Cloud Policy service) | Admin | If the policy is not configured, web search is available in commercial tenants unless the policy for optional connected experiences in Office is disabled; in GCC and DoD it is off by default [5] |
| Web content toggle (**Settings > Personalization > Advanced**) | User, when web search is on | Turns web grounding off for your own chats [5] |
| Frontier | Admin | Frontier features reach users only after an admin turns on Frontier for them; Copilot-related Frontier features show only for users with a Copilot license [14] |
| Teams meeting Copilot policy | Admin, then organizer | Decides whether Copilot needs a saved transcript (Unit 5) [21] |

Two more belong on every admin checklist: who gets a license (assign by use case, not by job title) and whether data loss prevention covers Copilot (Unit 10) [44].

**Unit 1 checklist**
- [ ] I know which of the three experiences I have
- [ ] I see the Work label and green shield before I paste work content
- [ ] I know whether web search is on in my tenant
- [ ] I open one citation before I act on an answer

## Unit 2: Copilot, Cowork and Autopilot

In 2026 Microsoft split Copilot into layers that differ in how much work they do on their own. On September 25, 2026, Microsoft introduced a new Copilot with three parts: Home, Code and Autopilot [7]. "Home is your new starting point in Copilot, where Chat and Cowork come together in one place" [7].

The two videos of this unit were recorded when the always-on agent was still called Microsoft Scout. Microsoft renamed it in September 2026: "Autopilot, previously called Scout" [7]. Read "Scout" in the videos as "Autopilot".

### The four layers at a glance

| Layer | What it does | Who starts it | Billing (as of December 2026) | Status (as of December 2026) |
|---|---|---|---|---|
| **Chat** | Answers, drafts, summaries, one request at a time | You, with a prompt | Included in the license | Generally available |
| **Cowork** | "Carries out tasks on your behalf, such as sending emails, creating documents, scheduling meetings, and searching across your organization" [10] | You, with a goal; it can also run on a schedule or trigger | Copilot license plus usage-based Copilot Credits [9] | Generally available since June 16, 2026 [9] |
| **Code** | Builds small apps, dashboards and trackers from a description [7][11] | You | Usage-based [11] | Frontier program [11] |
| **Autopilot** (previously Scout) | An always-on agent that works under its own identity and acts without being prompted each time [8] | Runs continuously toward goals you set | Usage-based [11] | Private preview and Frontier [7][8][11] |

Autopilot launched on June 2, 2026 as Microsoft Scout, built on the open-source OpenClaw technology, with each agent operating "under its own governed Entra identity" [8].

### How the layers differ in practice

The useful question is not "which is smartest" but "who does the last step". Take one goal: "Prepare the customer review for Contoso next Tuesday."

- **Chat** gives you a summary of recent mail and a draft agenda. You send the invitation, book the room and file the notes yourself.
- **Cowork** collects the mail, updates the tracker, drafts the agenda and proposes a meeting. It asks before it sends the invitation [10]. You approve or change it.
- **Autopilot** would watch for the review date on its own and start the preparation without a new prompt, under its own identity [8]. As of December 2026 it is in preview and not something to build a customer process on.

A rule of thumb: if the answer is the result, use Chat. If someone still has to send, book, file or post something afterward, it is a Cowork task.

### What Cowork needs

As of December 2026 Cowork needs three things [9][11]:

- The Microsoft 365 Copilot user subscription license.
- Usage-based billing with Copilot Credits. Each task's price depends on model use, context retrieval, tool calls and runtime. Pay-as-you-go is "priced at $0.01 per Copilot Credit"; a pre-purchase plan gives volume discounts [9].
- Admin enablement. Cowork is off by default; admins decide who gets access and can set spending limits, alerts and per-user caps [9].

"Cowork asks for your permission before taking sensitive actions, like sending an email or posting a message in Teams" [10]. That approval prompt is your control. Read it every time.

Unit 15 of the course shows Cowork in practice, with skills, scheduled prompts and limits. [Article 2](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/) covers it in depth.

### Which layer fits which task?

| Task | Best layer | Why |
|---|---|---|
| Summarize a long thread before a call | Chat | One step, you read the result |
| Draft a reply in your voice | Chat (in Outlook) | You send it yourself |
| Build the weekly status package and send it after review | Cowork | Several tools, ends in a sent mail |
| Prepare every customer meeting automatically | Cowork with a schedule today; Autopilot later | Recurring, multi-step |
| A small tracker app for your team | Code | Builds an app, not a document |
| Anything that pays, deletes or commits the company | No layer alone | Keep a human decision |

Before your team opens Cowork, agree who may use it, the monthly cap per user (admins can set caps and alerts [9]) and which actions always need approval. Frontier features "may be modified, suspended, or discontinued" and do not come with the same compliance commitments as generally available services [14]. Do not build critical processes on Code or Autopilot yet.

## Unit 3: Prompts that save time

A prompt is the instruction you give Copilot. Microsoft Support names four elements of a good prompt: **goal, context, source and expectations** [15]. The same page adds two habits: keep the conversation going, and give lots of detail, because Copilot "is limited to your current conversation" [15].

### The four elements, explained

| Element | Question it answers | Weak | Strong |
|---|---|---|---|
| Goal | What do you want? | "Summarize this." | "Summarize the supplier thread so I can decide on the contract today." |
| Context | Why, for whom, what situation? | (missing) | "I am the project lead. The steering committee meets Friday." |
| Source | Which content should Copilot use? | (missing) | "Use the thread 'Q1 pricing' and the file Contract_v3.docx." |
| Expectations | Format, length, tone, what to leave out | (missing) | "Five bullets, plain language, list open risks last, no names of individuals." |

A complete version reads: *"I lead the Atlas project and meet the steering committee on Friday. Summarize the email thread 'Q1 pricing' and Contract_v3.docx so I can decide whether to sign. Give five bullets in plain language, then list open risks with the source for each."*

### Why there is no perfect prompt

The second video of this unit makes one point well: there is no perfect prompt. Avoid the "mega prompt", one long instruction that tries to do everything. Short rounds work better because you can check each step. A practical loop:

1. **Ask for the raw material.** "List every decision and open question in this thread, with the date."
2. **Shape it.** "Group these into budget, schedule and scope."
3. **Write the output.** "Draft a 150-word update for the steering committee from this."
4. **Critique it.** "What is missing or weak in this draft? Which claim has no source?"

Tone is part of context. Tell Copilot who reads the result ("a customer who is already annoyed", "the CFO, who reads on a phone") and it will adjust length and wording better than with adjectives like "professional".

### Chained workflows for email and meetings

The first video of this unit argues that the time savings come from chains, not single prompts. A chain links steps that each produce something you check. Three chains that work with the Premium license (templates 4 and 5 below form a fourth one for meetings):

**Inbox chain (Outlook, morning, 10 minutes)**
1. Run the triage prompt (template 1 below) in Copilot Chat.
2. Open the two most important threads and use **Summary by Copilot** in Outlook. The summary can include numbered citations that jump to the message they came from [18].
3. Draft the replies with template 3.
4. Before you send a sensitive reply, use **Coaching by Copilot**. Copilot "will review your email and offer suggestions on improving the tone, clarity, and reader sentiment" [19].

**Excel chain (data to slide)**
1. Open the workbook and select the Copilot icon in the lower-right corner of Excel [20].
2. Start in **Chat only** mode, which "can analyze your workbook data and provide insights without making changes to your workbook" [20]. Ask: "Which three regions changed most since last quarter? Show the numbers."
3. Switch to **Plan** mode for changes. It proposes a plan for your review before anything changes [20]. Ask for a chart or a PivotTable.
4. Paste the chart into PowerPoint and ask Copilot there for one slide with the headline and two supporting points.

Excel's default is Edit mode, which changes your workbook directly [20]. On a shared workbook, start with Chat only or Plan.

**Document chain (Word to PowerPoint)**
1. In Word, open a blank document, open Copilot from the bottom-right corner and describe the draft: topic, audience, tone, format and length. To use a specific source, type "/" and choose the file [47].
2. Improve the draft in short rounds, then format the headings with Word Styles.
3. In PowerPoint, start a new presentation from your organization's template, open Copilot and describe the deck, pointing it to the Word document. Copilot understands the source structure better when the document uses Styles, and it works best with Word files under 24 MB [48].
4. Check every slide against the document and delete slides that only repeat it.

### Prompt templates for 12 everyday tasks

Replace the brackets. Templates that refer to your mail, files or meetings assume the Premium license. With Copilot Chat, attach the file or open the message first.

**Email and inbox**
1. *Triage:* "Summarize my unread emails from [today/since Monday] in two lines each. Mark which need a reply from me and why."
2. *Thread summary:* "Summarize this thread. List decisions, open questions and who owes what, with dates."
3. *Reply draft:* "Draft a reply that accepts [point], declines [point] politely and proposes [time]. Keep it under 120 words, friendly and direct."

**Meetings**
4. *Prep:* "Prepare me for my [meeting name] meeting. Summarize recent emails, chats and files with the attendees about [topic] and list three questions I should ask."
5. *Recap:* "List the decisions, action items with owners and due dates, and open risks from this meeting."

**Documents and reports**
6. *First draft:* "Draft a one-page project brief from [file 1] and [file 2]. Sections: goal, scope, timeline, risks. Use our terminology from the source files."
7. *Rewrite:* "Rewrite this section for executives: shorter, active voice, lead with the decision we need."
8. *Compare:* "Compare [file A] and [file B]. Table with the differences in price, scope and deadlines. Quote the exact clause for each."

**Data and analysis**
9. *Quick insight:* "In this table, which three [products/regions] changed most since last quarter? Show the numbers and a short reason if the data contains one."

**Planning and priorities**
10. *Eisenhower sort:* "Sort these action items into four groups: urgent and important, important but not urgent, urgent but not important, neither. Explain each placement in one line." (Unit 4)

**Teams**
11. *Catch-up:* "Summarize what I've missed in this chat since Monday. List decisions and questions addressed to me." (Unit 5)

**Quality check**
12. *Self-review:* "Check your last answer. Which statements are not supported by the sources you cited? What would you need to verify them?"

### Save, share and schedule prompts

Prompts that work should be reused, not retyped. Prompt Gallery in Copilot holds Microsoft's suggested prompts, "Your Prompts" that you save, and prompts shared with a team [16]. Recurring prompts can run on a schedule. Scheduled prompts are now called "Scheduled tasks", live in Task Hub and require a Microsoft 365 Copilot license [17]. You select "Schedule this" on a prompt, set time and frequency, and can run, edit, pause or delete schedules from the Scheduled tab [17]. In the initial release they run in Copilot Chat on the web and desktop, not in Teams, Outlook or mobile [17].

Good candidates for a schedule: a Monday summary of open items from last week's meetings, a Friday list of emails still waiting for your reply, a daily digest of two key Teams channels.

**Unit 3 checklist**
- [ ] I can name the four prompt elements
- [ ] I use one chain (inbox, meeting or Excel) every day this week
- [ ] I saved my three best prompts in Prompt Gallery
- [ ] I scheduled one recurring prompt

## Unit 4: Work smarter, not just faster

Copilot makes text cheap. That is useful and dangerous at the same time. This unit is about the two sides: using Copilot to decide what matters, and keeping AI output from burying your team.

### The Eisenhower matrix with Copilot

The first video of this unit starts with a familiar feeling: a long day, many ticked boxes, and the important project did not move. A flat task list puts a two-minute errand next to a customer presentation, as if both weighed the same. The Eisenhower matrix fixes that with two questions per task: is it urgent, and is it important?

| | Urgent | Not urgent |
|---|---|---|
| **Important** | Do it now | Schedule it |
| **Not important** | Delegate or batch it | Drop it |

Copilot helps with the sorting, not the judgment. The quality of the result depends on your definitions. Give them in the prompt:

> "Here are my open items from mail, Teams and Planner this week. Sort them into four groups: urgent and important, important but not urgent, urgent but not important, neither. Important means: affects the customer launch on March 3 or my team's budget. Urgent means: someone is blocked or a deadline is within 48 hours. Explain each placement in one line and mark items where you are unsure."

With the Premium license, Copilot can collect the items itself: "List action items assigned to me in emails, chats and meetings since Monday, with the source for each." Then run the sort on that list. Check the "unsure" items yourself.

### A weekly priority routine

1. **Monday, 15 minutes.** Run the collection prompt and the Eisenhower sort. Move "important but not urgent" items into your calendar as focus blocks.
2. **Daily, 5 minutes.** Ask: "Which of my important items have no time blocked this week?"
3. **Friday, 10 minutes.** Ask: "Which emails I sent this week have no reply yet?" and "Which action items from this week's meetings are still open?"
4. **Schedule the Monday and Friday prompts** as scheduled tasks so they run without you remembering [17].

The video also shows routing tasks automatically with Power Automate, for example moving flagged mail into Planner by quadrant. That is a reasonable pattern once the manual routine works for a few weeks. Automating a sorting rule you have not tested yet only moves the mess faster.

### Digital debt: when AI output slows you down

The second video of this unit tells the story of a team that produced three times more content after rollout, and leaders who trusted none of it. The video calls the result digital debt: unchecked AI artifacts that pile up faster than people can read them.

Three patterns from the video are worth naming, because you will see them in your own team:

| Pattern | What it looks like | Countermeasure |
|---|---|---|
| **Passive delegation** | People click "approve" or "send" on AI output they did not read | Review rules per output type; nobody approves what they did not read |
| **Context poisoning** | One wrong AI summary sits in a shared Loop component, and everyone later builds on it | AI summaries that inform a decision name their sources; wrong ones are corrected in place |
| **Completeness bias** | A 12-slide deck with a clean layout looks like a finished strategy | Judge the argument, not the format; ask "what decision does this support?" |

### Four rules against digital debt

- **Every AI summary that informs a decision names its sources.** No source, no decision.
- **One document is the record.** Copilot drafts go into the existing file or a named Page, not into a new copy each time (Unit 6).
- **Measure decisions, not words.** The video proposes "decision velocity", the time from question to a decision that holds. That is harder to fake than "hours saved".
- **Standardize prompts for recurring work.** Shared prompts in Prompt Gallery produce comparable outputs [16].

### Faster vs. smarter: what to measure

Microsoft's Copilot Dashboard reports "Copilot assisted hours." These are "broad approximations based on the best available research rather than precise calculations": the metric multiplies Copilot actions by assumed minutes per action, for example 6 minutes per search-and-summary action [46]. It measures activity, not better work.

For your own team, track one recurring task, such as the weekly status report: time from start to sent, corrections by the reviewer, and follow-up questions it triggers. If time goes down and corrections go up, you are faster, not smarter. Unit 19 of the course covers ROI in depth; see [article 2](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/).

**Unit 4 checklist**
- [ ] I wrote my own definitions of "urgent" and "important"
- [ ] I run the Monday sort and the Friday check for three weeks
- [ ] My team agreed that AI summaries without sources do not count as decisions
- [ ] I picked one task and measured time and corrections

## Unit 5: Copilot in Teams and Designer

Teams is where most people meet Copilot first. This unit covers meetings, chats and channels, then visual content with Designer and Create.

### Copilot in Teams meetings

A licensed participant can ask Copilot during and after a meeting for a summary, open questions, decisions or action items. Prompts are private: licensed participants "can ask prompts that are only visible to them" [21]. Only users with the Copilot add-on license can interact with Copilot in meetings [21].

What Copilot can do depends on the meeting policy set by the admin and the option chosen by the organizer [21]:

| Admin policy value | Organizer default | Can the organizer change it? | What it means |
|---|---|---|---|
| On with saved transcript required (default) | During and after the meeting | No | Copilot works during and after, but only with a transcript |
| On with transcript saved by default | During and after the meeting | Yes, to "Only during" or Off | Flexible, transcript on by default |
| On | Only during the meeting | Yes, to "During and after" or Off | Copilot works live without a saved transcript |
| Off | Off | Yes, to "Only during" or "During and after" | No Copilot by default |

"Only during the meeting" uses speech-to-text data "that isn't saved after the meeting or event ends" [21]. This is the option for sensitive meetings where nobody wants a transcript. Copilot is not available in end-to-end encrypted meetings, and prompts and responses may be retained under Purview policies even without a transcript [21].

The first video of this unit walks through licensing, admin settings and transcription. Its main advice holds: agree on a transcription policy before broad rollout, and tell people at the start of a meeting when Copilot is in use.

### Good meeting prompts

During the meeting: "Summarize the last 10 minutes" (for late joiners), "Where do we disagree?" and "What questions have not been answered yet?" After the meeting, use templates 5 and 12 from Unit 3.

Ask for names only where people expect it. A recap that quotes who said what can feel like surveillance in some teams.

### Copilot in Teams chats and channels

In a chat, select **Open Copilot** in the upper-right corner. In a channel, open the post view and select **Open Copilot** there [22]. Copilot helps you "get up to speed on conversations by quickly reviewing the main points, action items, and decisions without having to scroll through long threads" [22].

Facts that save frustration [22]:
- Copilot uses "a 30-day history as the default time frame unless you specify otherwise." Add a time frame like "last month" to your prompt.
- A thread needs at least 1,000 characters of text before you can generate a thread summary.
- "Copilot can't summarize images, loop components, or files shared in the chat thread."

Suggested prompts from Microsoft include "Summarize what I've missed" and "What links were shared?" [22].

### Copilot as a member of a group chat

You can also add Copilot to a group chat, either through **Add agents and bots** or by @mentioning Copilot [23]. Then its answers are shared. "The full response will automatically be shown to all chat members" when the response uses the web or sources everyone in the chat can access [23]. If Copilot uses sources that not everyone can open, the person who asked first sees a preview that is "visible only to them" and decides whether to share it [23].

To add Copilot to a chat or ask it questions, "a user must have a Copilot license"; users without one can still read responses others share [23]. Copilot is disabled in meeting chats and in chats with yourself [23].

Read the preview before you share. It is the moment where a confidential source could leak into a group conversation.

### Visual content: Designer and Create

The second video of this unit shows Microsoft Designer with a brand kit. As of December 2026 the picture differs by account type. Microsoft Designer is "available for personal use with a Microsoft account," and its FAQ says only one brand kit can be saved at a time [25]. For work accounts, use the **Create** module in the Microsoft Copilot app. It has Poster, Banner, Infographic and Image tabs, and brand kits with logos, colors, fonts and templates are loaded by your organization [24].

A safe workflow for visuals: start from the brand kit, describe the audience and the one message, generate three options, check every letter of text in the image, and let marketing or communications sign off before anything is published.

The Designer video also touches Fabric Dataflows Gen2. That part belongs to data preparation, not to visual design; Unit 10 covers Fabric.

**Unit 5 checklist**
- [ ] I know which Teams meeting policy my organization uses
- [ ] I use "Only during the meeting" or no Copilot for sensitive meetings
- [ ] I catch up on long chats with "Summarize what I've missed"
- [ ] I read the preview before I share a Copilot answer in a group chat
- [ ] I use Create with the brand kit for work visuals, not a personal Designer account

## Unit 6: Pages and Notebooks

A chat answer disappears into history. Two features fix that in different ways. Pages keep one result. Notebooks keep a set of sources.

### Copilot Pages: make an answer durable

The first video of this unit calls this "the quiet problem of every AI chat": you scroll away and the good answer is gone. Copilot Pages turns the answer into content you can edit and share. Below a Copilot Chat response, select the ellipsis and then **Edit in Pages**; you can add the response to a new or existing page [26]. Colleagues can co-edit the page with you and with Copilot in real time [26]. For work accounts, Pages is available to users with SharePoint or OneDrive storage, including users without a Microsoft 365 Copilot license [26].

**How to use a Page well:** give it a clear name ("Vendor comparison, Q1, draft"), delete anything you cannot verify, share it with the two or three people who need it, and ask Copilot on the page for the next step. When it becomes a decision, move the content into the official document that has an owner.

Pages are stored in a user-owned SharePoint Embedded container shared with Loop "My workspace" and Copilot Notebooks [30]. When the user leaves, the container follows the OneDrive deletion lifecycle and an admin must hand it over manually [30]. Do not let a page become the only copy of a decision that twelve people depend on.

### Copilot Notebooks: give Copilot a smaller world

The other two videos of this unit (one is a shorter version of the other) make one point: Copilot feels random until you give it a home. In a normal chat Copilot draws on everything it can reach. It does not know that only five of your files matter.

Copilot Notebooks are "AI-powered workspaces" where you collect references. Copilot "uses only this curated content" to answer [27]. You can add Word, PowerPoint and Excel files, PDFs, Copilot pages, Loop and OneNote content and web URLs [27]. Copilot uses up to 300 files per notebook; if you add a SharePoint folder or site, it picks the 300 most relevant files you can access, so add important files directly [27]. Notebooks offer audio overviews in eight languages, including English, Spanish and German [27]. Deleting a notebook is permanent [27]. Notebooks are available with a Microsoft 365 Copilot license or with Copilot Chat; creating one requires a SharePoint or OneDrive service plan [27].

**Set up a project notebook in five steps:**
1. Create a notebook named after the project.
2. Add the five to ten files that define the project: brief, plan, budget, risk log, last status report.
3. Leave out drafts and old versions. A notebook with last quarter's plan will quote last quarter's plan.
4. Add a short instruction note at the top: "Current plan is Plan_v4. Budget figures come only from Budget_2027.xlsx."
5. Test with three questions you can answer yourself, such as "What is the current go-live date?" Check the citations.

Good notebook prompts: "What changed between the last two status reports?", "List all risks with owner and mitigation, from the risk log only", "Draft this week's status report in the same structure as last week's."

### Researcher and Analyst for heavier work

Two built-in agents go further than a chat answer. **Researcher** is built for deep, multi-step research with citations. It uses Microsoft Graph, connectors and the Bing index, typically answers in under five minutes for simple queries and in 10 to 45 minutes for complex ones, and is limited to 25 queries per user per month [28]. **Analyst** is built for data. It calculates statistics, finds trends and outliers in Excel or CSV files and returns a report with charts and tables [29]. You find Analyst under **Agents** in the Copilot app [29]. Admins can block Researcher and Analyst [28].

Use Researcher for a cited report and Analyst for a number or chart. Save the result as a Page if others need it.

### When to use which

| You want to | Use | Stays where |
|---|---|---|
| Ask a quick question or draft something once | Copilot Chat | Chat history |
| Keep and co-edit one result with colleagues | Copilot Pages [26] | Your personal container [30] |
| Work repeatedly on a project with a fixed set of sources | Copilot Notebooks [27] | Your personal container [30] |
| Get a cited multi-source report | Researcher [28] | Chat, then a Page |
| Calculate trends from a spreadsheet | Analyst [29] | Chat, then a Page or the workbook |
| Store the official record | Word file or SharePoint page | A SharePoint site with an owner |

**Unit 6 checklist**
- [ ] I saved one useful answer as a Page and shared it
- [ ] I built one project notebook with no more than ten curated files
- [ ] I know that Pages and Notebooks live in my personal container
- [ ] I moved one finished result into the official document

## Unit 7: Loop, SharePoint or Teams?

The first video of this unit opens with a question nobody asks on day one: where does collaboration content actually live? People ask later, when someone leaves, an auditor calls or a customer sees a page they should not have seen. The real question is not which app to use but which storage and permission model sits behind it.

### Where content is stored

Microsoft documents the storage behind Loop and related features [30]:

| Where you create it | Where it is stored | Who controls it |
|---|---|---|
| Loop app workspace | SharePoint Embedded container | Workspace members; shared workspaces become ownerless when all owners leave |
| Loop "My workspace", Copilot Pages, Copilot Notebooks | User-owned SharePoint Embedded container | The user; follows the OneDrive lifecycle |
| Loop component in a Teams private chat or meeting | Creator's OneDrive | The creator |
| Loop component in a Teams channel | The channel's SharePoint site | The team's site owners |
| Loop component in Outlook, OneNote or Whiteboard | Creator's OneDrive | The creator |

The second column decides what happens when people leave and which permission model applies. It also decides what Copilot can find for whom, because Copilot follows the same permissions [4].

### Decision table

| Need | Best place | Why | Watch out |
|---|---|---|---|
| Fast co-editing of a list or agenda inside a chat or email | Loop component | A component "stays in sync across all the places that it is shared" [31] | Stored in the creator's OneDrive when created in a private chat or Outlook [30] |
| A project hub with pages, tasks and notes for a small team | Loop workspace | Brings pages and components together in one place | Shared workspaces become ownerless when all owners leave [30] |
| Official documents, records and team files | SharePoint site (often behind a Teams team) | Permissions, retention and metadata at site level | Permissions drift over time; review them |
| Day-to-day conversation and meetings | Teams channel | Files in a channel land in the channel's SharePoint site [30] | Chats are not a filing system |

A simple rule: draft in Loop, decide in Teams, store the result in SharePoint. If a Loop page becomes important, move its content into a SharePoint page or document that has an owner.

### Loop workspaces in practice

The second video of this unit creates a Loop workspace in Teams and shows tasks that sync to Planner and To Do. A workspace is a project room of pages and portable components. It works well for:

- A product launch with five people who need a shared checklist, notes and a decision log.
- A recurring meeting series where the agenda is a Loop component that everyone edits before the meeting.
- Brainstorming that will later become a formal document.

It works less well for regulated records, content that must outlive the project team, and anything a customer will see.

**Set up a workspace that does not become an orphan:**
1. Give it at least two owners from the start.
2. Add a "Read me" page with the purpose, the end date and where final results go.
3. Use one task list, not one per page.
4. At the end date, move decisions and final documents to the team's SharePoint site.
5. Archive or delete the workspace.

### What admins should know

Copilot Pages and Notebooks share the same user-owned storage container as Loop "My workspace" [30]. Admins who want to prevent the personal container must disable both "Create and view Copilot Pages and Copilot Notebooks" and "Create Loop workspaces in Loop" for the same user; disabling only one does not block it [30].

### How the choice affects Copilot

Copilot answers better from content that has one home and an owner. Take decisions out of chat, keep only the final version in SharePoint, and put an owner on everything shared. Content without an owner is not updated, and Copilot keeps quoting it.

**Unit 7 checklist**
- [ ] I know where my last three Loop components are stored
- [ ] Every shared Loop workspace I own has a second owner
- [ ] Our team's final documents live in a SharePoint site, not in chats
- [ ] Admins checked both policies that control the personal container

## Unit 8: Forms, Places and knowledge

Three tools in this unit look unrelated: surveys, office booking and knowledge curation. They share one idea. Each turns scattered information into structured data that people and Copilot can use.

### Microsoft Forms with Copilot

The first video of this unit describes Forms simply: the survey and quiz editor you already own. It runs in the browser, needs no installation and turns a blank page into a survey, poll or quiz. Responses land in a table that updates itself, and a Power Automate flow can take over the follow-up. That makes a form the entry point to a small process, not just a questionnaire.

With a Copilot license, Copilot in Forms "can generate a complete survey based on your purpose and objective," suggest improvements and, after responses come in, provide "a summary of key findings and actionable insights" [32]. Microsoft notes that Copilot in Forms "does not search online for additional data," so generated quiz content can be outdated or wrong and must be reviewed before you send it [33].

**Build a survey with Copilot in six steps:**
1. Write the purpose in one sentence: "Find out why field staff submit expenses late."
2. Prompt Copilot in Forms: "Create a 10-question feedback survey for the new expense process. Audience: field staff. Mix rating scales and two open questions. Keep each question under 15 words."
3. Delete every question whose answer you would not act on.
4. Check for leading questions ("How much do you like the new process?") and rewrite them neutrally.
5. Test the form on your phone. Field staff will.
6. After responses arrive, ask Copilot for a summary of key findings, then read twenty open answers yourself before you present the summary.

Microsoft's FAQ rules out using Copilot in Forms for "employment-related situations such as evaluating performance" [33]. Do not use AI-generated quizzes to rate employees.

### Microsoft Places

The second video starts with a scene many hybrid workers know: you drive to the office and half your team is at home. Microsoft Places is "an AI-powered workplace app that supports flexible work," with desk booking in Teams and Outlook and occupancy insights [34]. The video walks through four areas: work plans, desk and room booking, check-in and analytics.

Most Places features depend on a complete hierarchy of buildings, floors, rooms and desks, so setup is an admin and facilities project [34]. Licensing changed in 2026. Since April 1, 2026, Places Finder and Places Explorer come with Microsoft 365 licenses that include Outlook and Teams calendar access, such as E3, E5 and the Business plans; desk booking and space analytics need the Teams Shared Space license [35]. Check which features your license covers before you plan a rollout around the video's demo.

**Places readiness checklist (facilities and IT):**
- [ ] Buildings, floors, rooms and desks exist with correct names, and room and desk mailboxes are linked to the right floor
- [ ] A named owner keeps the hierarchy current after moves
- [ ] You decided which analytics you will actually use for space decisions

### Knowledge after Viva Topics

The third video of this unit shows how to curate Viva Topics: review AI-detected topics, merge duplicates and build topic cards. Viva Topics was retired in February 2025, and Microsoft moved its focus to "building AI-powered knowledge experiences in Copilot." Published topic pages became standard SharePoint pages [36]. The product is gone. The curation skill is not, because the same problem now shows up in Copilot answers.

Microsoft recommends using SharePoint to publish and organize knowledge, so that Microsoft Search can find it and Copilot can use it [36]. Apply the old topic-curation steps to SharePoint pages:

1. **Pick canonical pages** for the 20 questions people ask most, such as "How do I book travel?" or "Who approves purchase orders?" Give each page an owner.
2. **Merge duplicates.** Two pages about the same process produce mixed answers. Keep one, redirect or delete the other.
3. **Write for retrieval.** Put the answer in the first paragraph. Use the words people search with. Add the date of the last review.
4. **Retire stale content** or move it to an archive site that Copilot does not need.
5. **Test with Copilot.** Ask each of the 20 questions and check that the answer cites the canonical page.

This is the cheapest way to improve Copilot answers for everyone in your organization. It needs no license and no developer.

**Unit 8 checklist**
- [ ] I built one survey with Copilot and removed questions I would not act on
- [ ] I know which Places features our licenses include
- [ ] Our top 20 questions each have one canonical page with an owner

## Unit 9: Connect your own data

Grounding means giving the model the right facts before it writes. Out of the box, Copilot with the Premium license uses Microsoft Graph and Work IQ to reach your mail, calendar, chats, meetings and the files you can access in OneDrive and SharePoint [1]. Everything outside Microsoft 365, such as a CRM, an ERP system or a ticketing tool, is invisible unless someone connects it.

The videos of this unit make the same point from three angles. One shows a sales leader asking for the current pipeline: Copilot pulls quotes and meeting notes but not the CRM numbers, so the answer sounds confident and is incomplete. Another uses Dynamics 365: Copilot gives generic forecasts until it can use the company's own history. The third calls an ungrounded Copilot "blind, not broken". The cure in all three is the same: connect the system that holds the facts, with its permissions.

### Copilot connectors: synced and federated

Microsoft now calls them **Microsoft 365 Copilot connectors**. Older material says "Graph connectors" (the third video of this unit) or "BizChat" for what is now Copilot Chat (the second video). Connectors "extend the reach of Microsoft Copilot and Microsoft Search experiences by connecting to data beyond Microsoft 365" [37]. Microsoft offers more than 100 prebuilt connectors, for example for Box, Confluence, Salesforce, ServiceNow, SAP, Jira and network file shares [37].

There are two kinds [37]:

| | Synced connector | Federated connector |
|---|---|---|
| How it works | Ingests items into the Microsoft Graph index with content, metadata and an access control list | Uses the Model Context Protocol to fetch data in real time, without indexing it into Microsoft 365 |
| Permissions | Copilot only shows items to users who have access in the source system | Respects source permissions and authentication (OAuth 2.0) |
| Best for | Large, fairly stable content such as wikis, knowledge bases, document archives | Live, dynamic or sensitive data such as open tickets or current stock |
| Access | Read-only search and grounding | Read-only; Microsoft announced write actions starting early October 2026, so check your tenant |

The Model Context Protocol (MCP) "is an open-source standard for connecting AI applications to external systems" [38]. Unit 16 of the course explains MCP in detail; see [article 2](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/).

The access control list is the important part. A connector that indexes Confluence pages without their permissions would show restricted pages to everyone. Ask that question first for every connector.

### Plan your first connector in six steps

The connector video lays out a sensible sequence. In plain terms:

1. **Pick one workflow, not one system.** "Account managers prepare customer calls" is a workflow. "Connect Salesforce" is a project without a finish line.
2. **List the questions** the workflow needs answered: open opportunities, last order, open support tickets.
3. **Choose the minimal data.** Index only the objects and fields those questions need. Leave out salary, health and other sensitive fields.
4. **Decide synced or federated.** Stable reference content suits a synced connector. Live status, such as open tickets, suits a federated one [37].
5. **Confirm identity mapping.** Users in the source system must map to their Microsoft Entra accounts, so permissions carry over. Test with two users who should see different records.
6. **Name a business owner and a test group.** Roll out to ten people, ask them the questions from step 2 and review what each person can now see.

The second video uses the Teams Toolkit for custom connectors. That tool is now the Microsoft 365 Agents Toolkit. Prebuilt connectors need no code; they are set up by an admin.

### Connectors, agents and actions

A connector makes data findable. It does not make Copilot act in the source system. When you want Copilot to create a ticket or update a record, you need an agent with actions, usually built in Copilot Studio. Microsoft describes agents as specialized assistants that "can retrieve information, summarize data, or even take actions like sending emails or updating records" [45]. Units 11 to 14 cover building agents, and [article 2](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/) explains when an agent is the better choice.

| Goal | Use |
|---|---|
| Find and cite content from a wiki or file share | Synced Copilot connector |
| See current status in a live system | Federated Copilot connector |
| Ask questions of structured business data in Fabric | Fabric data agent (Unit 10) |
| Create or change records in another system | Agent with actions (article 2) |

**Unit 9 checklist**
- [ ] I can explain the difference between a synced and a federated connector
- [ ] Our first connector is scoped to one workflow with a named owner
- [ ] Permissions were tested with two users who should see different data

## Unit 10: Business data and permissions

This unit covers the two things that decide answer quality most: structured business data and permissions. The second video of this unit puts it bluntly: the main reason Copilot disappoints has nothing to do with the AI model. It has to do with your data.

### Fabric data agents: ask questions of your business data

The first video shows Copilot and Fabric data agents answering one question across CRM, ERP and database data. Structured data in Microsoft Fabric can be made available to Copilot through a Fabric data agent. After you create and validate a data agent, you publish it with **Publish to Agent Store**; users then chat with it directly or attach it in Copilot by typing @ [39]. Supported sources include warehouses, lakehouses, Power BI semantic models, KQL databases, mirrored databases and ontologies [39]. Row-level and column-level security are respected [39].

Requirements as of December 2026: a paid F2 or higher Fabric capacity (or Power BI Premium P1 or higher with Fabric enabled), cross-geo processing and storing for AI enabled, and the data agent and Copilot in the same tenant [39]. Responses might leave Fabric's compliance boundary, and Copilot may rephrase the agent's results [39].

**How to start with a data agent:**
1. Pick one semantic model that people already trust, for example the monthly sales model.
2. Write down ten questions business users ask about it, with the correct answers.
3. Create the data agent, add instructions on terms ("revenue means net revenue after returns") and test the ten questions.
4. Publish to a small group.
5. Check board-report numbers against the source report every time. Copilot may rephrase the agent's results [39].

### Permissions decide what Copilot finds

Copilot "only surfaces organizational data to which individual users have at least view permissions" [4]. That sounds safe. The catch is the word "have". If a file is shared with everyone in the company by mistake, every user technically has access, and Copilot can find it in seconds. Copilot changes nobody's permissions. It changes how fast people find what their permissions already allow.

Weak results and unwanted results usually come from the same three problems:

1. **Clutter.** Ten versions of the same proposal. Copilot cannot know which one is final.
2. **Broken or broad permissions.** Old sites shared with everyone, sharing links that never expire. Copilot surfaces what users can technically open, even if nobody meant them to see it [4].
3. **Missing structure.** No metadata, no naming convention, decisions buried in chat threads.

### Data readiness checklist for a team (one afternoon)

- [ ] Delete or archive superseded versions in your main library
- [ ] Mark final documents clearly (file name or a "Status" column)
- [ ] Add one or two metadata columns people actually use, such as "Customer" and "Document type"
- [ ] Check who has access to the site and remove "Everyone except external users" where it is not intended
- [ ] Replace anonymous or organization-wide sharing links on sensitive files with specific-people links
- [ ] Move decisions from chat into a document or page that has an owner
- [ ] Ask Copilot five typical questions and check which sources it cites

The video adds a step for scale: use Power Automate to fill metadata or flag files without a status. That helps once the columns exist and people agree on their meaning.

### Tenant-wide controls for admins

Admins have tools for the tenant-wide version of this task. Microsoft's oversharing blueprint has three pillars (remediate oversharing, set up guardrails, meet regulations) and notes that SharePoint Advanced Management "is included with your Microsoft Copilot license" [40].

| Problem | Control | What it does |
|---|---|---|
| Oversharing in SharePoint | SharePoint Advanced Management, included with the Copilot license [40] | Reports and controls for sharing, access and site governance |
| Finding overshared content tenant-wide | Purview Data Security Posture Management (DSPM) data risk assessments [43] | A weekly default assessment flags overshared data so you can fix it before or during rollout |
| A site that must not appear in Copilot | Restricted Content Discovery [42] | Keeps the site's content out of organization-wide search and Copilot responses and removes Copilot entry points on the site; permissions stay unchanged |
| Short-term bridge during cleanup | Restricted SharePoint Search, up to 100 allowed sites [41] | Limits organization-wide search and Copilot to an allow list. It is "not a security boundary," and new enablement has been blocked since July 31, 2026 [41] |
| Unlabeled sensitive files | Sensitivity labels [43] | New content that Copilot drafts in Word, PowerPoint or Outlook from a labeled file inherits the label and its protection. For encrypted files, users need the VIEW and EXTRACT usage rights before Copilot returns the data |
| Labeled confidential files used in answers | Purview DLP with the Copilot policy location and a sensitivity label condition [44] | Copilot and Cowork "don't access or use the content of the item in the response," although it may still appear in citations [44] |

Many 2024 guides recommend Restricted SharePoint Search. Microsoft now calls it "a short-term solution" [41]. Fix permissions instead. Labels only help if files carry them, so set default labels for sensitive libraries before you rely on DLP.

### A permissions review in four steps

1. **Find the top 20 overshared sites** with SharePoint Advanced Management reports or a Purview data risk assessment [40][43].
2. **Ask the site owners** to confirm who should have access. Sites without an owner get one or get archived.
3. **Fix the links.** Replace organization-wide links on sensitive files, and shorten link expiry where policy allows.
4. **Test with Copilot** as a normal user: "Show me documents about salaries", "What are the latest board minutes?" If Copilot finds something it should not, fix the permission, not the prompt.

Unit 17 and Unit 18 of the course go further into privacy, memory and agent control. [Article 2](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/) covers them.

**Unit 10 checklist**
- [ ] Our main library has one final version per document and a status column
- [ ] Nobody in the team uses organization-wide links for sensitive files
- [ ] Admins know our top 20 overshared sites and have a plan for each
- [ ] Copilot test questions return only content the tester should see

## Three worked examples from start to finish

The examples are illustrative and assume the Premium license.

### Example 1: a team lead's Monday in 45 minutes

**Situation.** A team lead faces 60 unread emails, two Friday meetings and a status report due at noon.

1. **Inbox (10 minutes).** In Copilot Chat: "Summarize my unread emails since Friday 3 pm in two lines each. Mark which need a reply from me today and why." She opens the two threads that matter most, checks the details with **Summary by Copilot** in Outlook [18] and edits two drafted replies. For the one to an unhappy customer she runs **Coaching by Copilot** before sending [19].
2. **Meetings (10 minutes).** In the Friday meeting recap, she asks: "List decisions, action items with owners and due dates, and open risks." The items go into a Loop component in the team chat [31].
3. **Status report (20 minutes).** In the project notebook, which contains the plan, the risk log and last week's report, she asks: "Draft this week's status report in the same structure as last week's. Use only the notebook sources. Mark anything that changed since last week." [27] She checks every number against the risk log and saves the result as a Page to share with her manager [26].
4. **Follow-up (5 minutes).** She schedules a Friday prompt: "List emails I sent this week that have no reply yet" [17].

**What would break it:** a notebook that still contains last quarter's plan.

### Example 2: a customer feedback loop with Forms, Excel and a Page

**Situation.** A service team wants to know why customers rate onboarding lower than last year.

1. **Survey.** The team lead uses Copilot in Forms: "Create an 8-question survey about our onboarding. Audience: customers in their first 60 days. Two rating questions, one question about the slowest step, one open question." She removes two questions nobody would act on and fixes one leading question [32][33].
2. **Responses.** After two weeks, 140 answers are in. Copilot in Forms gives a summary of key findings [32]. She reads 20 open answers herself and notes two themes the summary missed.
3. **Analysis.** She opens the response workbook in Excel in **Chat only** mode and asks: "Compare average ratings by region and by onboarding month. Which group is lowest?" [20] Then she switches to **Plan** mode to add a chart.
4. **Decision and record.** She asks Copilot Chat for a one-page summary with the numbers, the two extra themes and three proposed changes, and saves it as a Page [26]. The team edits it on Thursday, and the final decision goes into the team's SharePoint site.

**What would break it:** treating the AI summary of open answers as the whole truth. The two themes it missed were the most important ones.

### Example 3: getting a team library ready for Copilot

**Situation.** A sales team complains that Copilot quotes outdated price lists and once showed a document from HR.

1. **Diagnosis (30 minutes).** The team asks Copilot five typical questions and records the cited sources. Three answers cite old price lists. One cites an HR file stored in a sales site that was shared with everyone.
2. **Clean-up (2 hours).** They archive 40 superseded price lists, add a "Status" column with "Final" and "Draft", and rename the current list "Price list 2027 FINAL".
3. **Permissions (1 hour, with IT).** IT finds the HR folder in a SharePoint Advanced Management report [40], moves it to the HR site and replaces organization-wide links in the sales library with specific-people links.
4. **Canonical pages.** The team writes one SharePoint page "How we price" with an owner and a review date [36].
5. **Retest.** The same five questions now cite the current price list and the new page. The HR file no longer appears.

**What would break it:** fixing the prompt instead of the library. No prompt can tell Copilot which of 40 price lists is valid.

## Common mistakes when using Microsoft 365 Copilot

| Mistake | Why it hurts | Better |
|---|---|---|
| Using Copilot like a search engine ("budget Q3") | Vague prompts get vague answers | State goal, context, source and expectations [15] |
| One giant prompt for a complex task | Errors hide inside long outputs | Short rounds you can check |
| Trusting numbers without checking the source | Copilot can fabricate plausible content [6] | Open the citation; ask "which statements are not supported?" |
| Expecting Copilot Chat to know your files | Copilot Chat uses work content only when you provide it [1] | Attach the file, or use the Premium license |
| Sharing a group-chat answer without reading the preview | Sources may not be open to everyone in the chat [23] | Read the preview, then decide |
| Keeping decisions only in Pages or chats | Personal containers follow the owner's lifecycle [30] | Move final results to a SharePoint site with an owner |
| Connecting a system without checking permissions | Users may see records they should not | Test with two users who should see different data |
| Rolling out licenses before cleaning permissions | Copilot surfaces what users can technically open [4] | Oversharing review first [40] |

## Limits and honest critique

Copilot is useful. It is also oversold.

**It is wrong sometimes, and it sounds sure when it is.** Microsoft's own documentation warns that Copilot may include information that "isn't present in its input sources" and that overreliance happens "mainly because mistakes in AI outputs may be hard to detect" [6]. Checking costs time, and that time belongs in every productivity estimate.

**It only knows what it can reach.** Without connectors, your CRM and ERP do not exist for Copilot. Each connector is a new integration to run and secure [37].

**Permissions are the product.** Copilot does not create new access, but it removes the "security by obscurity" that many tenants relied on. If your permission model is weak, Copilot will show it.

**Summaries hide what they leave out.** A thread summary is shorter because something was dropped. Copilot in Teams cannot summarize images, Loop components or files shared in the thread [22]. Read the original when the stakes are high.

**Names and features change monthly.** Several course videos were accurate when recorded and are now partly outdated: Scout is Autopilot, Viva Topics is gone, Graph connectors are Copilot connectors, BizChat is Copilot Chat, Designer is for personal accounts. Expect to re-check.

**Productivity numbers are soft.** Assisted hours are an estimate built on assumed minutes per action [46]. They do not replace your own before-and-after measurement.

**Some work should stay human.** Microsoft's Copilot in Forms FAQ rules out "employment-related situations such as evaluating performance" [33]. Personnel matters and legally binding commitments need human accountability.

## Glossary: Copilot terms from A to Z

- **Autopilot:** An always-on agent with its own identity that works toward goals without being prompted each time; previously called Scout [7][8].
- **Copilot Chat (Basic):** The chat experience included with eligible Microsoft 365 licenses; mainly web data [1].
- **Copilot connectors:** Connections that bring data from outside Microsoft 365 into Copilot and search, either synced into the Microsoft Graph index or federated through MCP [37].
- **Copilot Credits:** The unit for usage-based billing of Cowork, Code, Autopilot and other advanced work [9][11].
- **Cowork:** Copilot's agentic mode for multi-step tasks with approvals [9][10].
- **Enterprise data protection (EDP):** The contractual protection for prompts and responses when signed in with an Entra account [1].
- **Fabric data agent:** An agent that answers questions over data in Microsoft Fabric and can be published to Copilot [39].
- **Frontier:** Microsoft's early-access program for preview features [14].
- **Restricted Content Discovery:** A site setting that keeps a site's content out of organization-wide search and Copilot responses without changing permissions [42].
- **Researcher:** A built-in agent for multi-step research with citations [28].
- **Work IQ:** "The intelligence layer that connects Copilot and agents to your organization's knowledge, context, people, and work" [12].

## FAQ: how to use Microsoft 365 Copilot

### How do I start using Microsoft 365 Copilot?

Sign in with your work account at the Microsoft Copilot app or open Copilot in Outlook, Teams, Word, Excel or PowerPoint. Check for the "Work" label and green shield [1]. Start with one real task, such as summarizing a long email thread, and write the prompt with a goal, context, source and expectations [15].

### Is Microsoft 365 Copilot free, and which license do I need?

Partly. Copilot Chat is included with eligible Microsoft 365 licenses and mainly uses web data. Microsoft 365 Copilot (Basic) gives Copilot in Word, Excel, PowerPoint and OneNote without the add-on. Automatic access to your mail, files and meetings needs the paid add-on [1]. As of December 2026 it costs $30.00 per user per month (annual, paid yearly) in the US [3].

### What is the difference between Copilot Chat and Microsoft 365 Copilot?

Copilot Chat uses web data and only the work content you provide in the prompt. Microsoft 365 Copilot (Premium) retrieves work data automatically through Microsoft Graph and Work IQ and gives the full in-app experience [1].

### What is the difference between Copilot, Cowork and Autopilot?

Chat answers one request at a time. Cowork carries out multi-step tasks and asks before sensitive actions; it is generally available since June 16, 2026 and billed with Copilot Credits [9][10]. Autopilot, previously called Scout, is an always-on agent in private preview and Frontier as of December 2026 [7][11].

### Can Copilot see all my company's files?

No. It "only surfaces organizational data to which individual users have at least view permissions" [4]. But if a file is shared too broadly, you technically have access, and Copilot can find it. That is why oversharing cleanup comes first [40].

### Does Microsoft use my prompts to train its AI?

Microsoft states that prompts, responses and data accessed through Microsoft Graph "aren't used to train foundation LLMs" [4]. Web search queries generated from your prompt are handled under separate terms [5]. Article 2 covers privacy in detail.

### Can Copilot summarize a Teams meeting without recording it?

Yes, if the meeting policy allows the "Only during the meeting" option. Copilot then uses speech-to-text data that is not saved after the meeting, and it is not available afterward [21]. The default policy requires a saved transcript [21].

### Can colleagues without a license use Copilot in a Teams group chat?

They can read answers that a licensed colleague shares in the chat, but they cannot @mention Copilot or ask it questions [23].

### How do I connect Copilot to Salesforce, SAP or ServiceNow?

Your admin sets up a Copilot connector; Microsoft offers more than 100 prebuilt ones [37]. For data in Microsoft Fabric, a Fabric data agent can be published to Copilot [39].

### How do I build a Copilot agent?

Article 2 of this course guide covers agents step by step, from Agent Builder to Copilot Studio: [Microsoft 365 Copilot agents](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/).

### How long does it take to learn Copilot?

Basic prompting can be learned in a few hours of practice with your own tasks. Data, connectors and governance take longer. This course has 20 learning units. We have no completion-time data yet; two units per week is a realistic pace to plan with.

### Is the Copilot Productivity Professional course a Microsoft certification?

No. It is a [free course from m365.fm](https://www.m365.fm/learn/course/copilot-productivity-professional/) with a final test and a certificate from M365.FM. It is not affiliated with Microsoft and does not replace a Microsoft certification.

## Next: article 2 on agents, Cowork and rollout

This article ends where Copilot stops being only an assistant. Units 11 to 20 of the course move from asking to delegating: what an agent is, how to build your first one, SharePoint agents, automated reports, Cowork in practice, context engineering and MCP, privacy and memory, agent control, whether Copilot is worth it, and how to roll it out with a learning center.

Read [article 2: Microsoft 365 Copilot agents](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/) next. Everything in units 9 and 10 carries over. An agent grounded on a messy, overshared site gives messy, overshared answers.

## Conclusion and first steps

Microsoft 365 Copilot is a writing assistant and a way to reach your organization's knowledge. What you get depends on three things you control more than the model: your license, your permissions and the quality of your content.

Use it where checking is cheaper than doing: summaries with citations, first drafts, comparisons, recurring reports. Give it a smaller world with Notebooks, keep good answers as Pages, and store decisions where they have an owner. Keep judgment and commitments with people.

**Your first steps this week**

- [ ] Check which Copilot experience you have (Work label, and whether Copilot can answer about your own mail) [1]
- [ ] Rewrite one recurring request with goal, context, source and expectations [15]
- [ ] Use Copilot on one meeting and one long email thread, and check every citation
- [ ] Sort your open tasks once with the Eisenhower prompt from Unit 4
- [ ] Create a notebook for your main project with no more than ten curated files [27]
- [ ] Save your three best prompts in Prompt Gallery and schedule one recurring task [16][17]
- [ ] Clean one SharePoint library you use daily: old versions out, final versions marked
- [ ] Watch the videos of [Unit 1 in the course](https://www.m365.fm/learn/course/copilot-productivity-professional/) and note which layer (Chat, Cowork, Autopilot) fits your work
- [ ] If you are an admin: review the web search policy, the Teams Copilot policy and your top 20 overshared sites [5][21][40]

---

## Further reading on m365.fm

**In-depth posts**
- [Microsoft Copilot vs Microsoft 365 Copilot: What Is the Difference?](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-vs-microsoft-365-copilot-difference/)
- [Is Copilot Free in Outlook and Word? Copilot Chat vs Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/is-copilot-free-in-outlook-and-word-copilot-chat-vs-microsoft-365-copilot/)
- [Microsoft 365 Copilot License Types Explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-license-types-and-requirements/)
- [The New Microsoft Copilot: Home, Code and Autopilot Explained](https://www.m365.fm/community/u/mirko-p/blog/new-microsoft-copilot-home-code-and-autopilot-explained/)
- [Copilot Prompts for Outlook and Teams Meetings](https://www.m365.fm/community/u/mirko-p/blog/copilot-prompts-for-outlook-and-teams-meetings/)
- [Copilot Prompts for Excel, PowerPoint and Power BI](https://www.m365.fm/community/u/mirko-p/blog/copilot-prompts-for-excel-powerpoint-and-power-bi/)
- [Copilot in Teams Meetings: Notes, Summaries and Recap Setup](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-teams-meetings-notes-summaries-recap-setup/)
- [Copilot Notebooks for Every Project](https://www.m365.fm/community/u/mirko-p/blog/copilot-notebooks-for-every-project-how-to-use/)
- [Microsoft Loop Explained: Components in Teams and Tips](https://www.m365.fm/community/u/mirko-p/blog/microsoft-loop-explained-components-teams-tips/)
- [How to Create and Use Microsoft Forms in Teams](https://www.m365.fm/community/u/mirko-p/blog/use-microsoft-forms-in-teams-polls-surveys-quizzes/)
- [What Can Microsoft 365 Copilot Actually See in SharePoint?](https://www.m365.fm/community/u/mirko-p/blog/what-can-copilot-access-in-sharepoint/)
- [Connect Microsoft 365 Copilot to Power BI Data with a Fabric Data Agent](https://www.m365.fm/community/u/mirko-p/blog/connect-microsoft-365-copilot-to-fabric-data-agent/)
- [Why Copilot Turns Oversharing into an Urgent Problem](https://www.m365.fm/community/u/mirko-p/blog/why-copilot-turns-oversharing-into-an-urgent-problem/)
- [How Accurate Is Microsoft Copilot? What Shapes the Response It Gives You](https://www.m365.fm/community/u/mirko-p/blog/what-shapes-microsoft-copilot-answers-and-accuracy/)

**Glossary terms (entities)**
[Microsoft 365 Copilot](https://www.m365.fm/entity/copilot/) · [Copilot Chat](https://www.m365.fm/entity/copilot-chat/) · [Copilot Pages](https://www.m365.fm/entity/copilot-pages/) · [Copilot Notebooks](https://www.m365.fm/entity/copilot-notebooks/) · [Copilot connectors](https://www.m365.fm/entity/copilot-connectors/) · [Oversharing](https://www.m365.fm/entity/oversharing/)

**The course**
- [Copilot Productivity Professional: free video course with final test and certificate](https://www.m365.fm/learn/course/copilot-productivity-professional/). 20 learning units, certificate from M365.FM (not a Microsoft certification).
- [Article 2: Microsoft 365 Copilot agents, Cowork, MCP and rollout](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/) (units 11 to 20).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the m365 Show on YouTube, where he publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform. He writes about how organizations adopt Copilot and agents without losing control of their data. [Editor: add role, short bio and photo.]

# Sources

All sources accessed December 4, 2026. Sources marked (S) were opened and checked in this research session or in the review rounds of the same day. Microsoft pages change often; the "last updated" dates noted were shown on the pages at the time of access.

1. What is Microsoft Copilot? (H1: Microsoft Copilot overview; comparison of Copilot Chat (Basic), Microsoft 365 Copilot (Basic), Microsoft 365 Copilot (Premium) and usage-based billing; last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
2. License options for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-license-options (S)
3. Microsoft 365 Copilot Chat (US price page with Microsoft 365 Copilot and Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)
4. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
5. Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/manage-public-web-access (S)
6. Application card: Microsoft Copilot (for organizations), formerly the transparency note (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-transparency-note (S)
7. Spataro, J.: Introducing the new Copilot with Home, Code and Autopilot (September 25, 2026). Official Microsoft Blog. https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/ (S)
8. Shahine, O.: Introducing Microsoft Scout, your always-on personal agent (June 2, 2026; banner "Scout is now Autopilot"). Microsoft 365 Blog. https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/02/introducing-microsoft-scout/ (S)
9. Lamanna, C.: Copilot Cowork is now generally available (June 16, 2026). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
10. Use Copilot Cowork (last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/cowork/use-cowork (S)
11. Understand usage-based billing for AI at work. Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/understand-usage-based-billing-ai-at-work (S)
12. Work IQ (feature page). Microsoft. https://www.microsoft.com/copilot/features/work-iq (S)
13. Available today: GPT-5 in Microsoft 365 Copilot (August 7, 2025). Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoft365copilotblog/available-today-gpt-5-in-microsoft-365-copilot/4441282 (S)
14. Get started with the Microsoft Copilot Frontier program (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier (S)
15. Write a great prompt in Microsoft Copilot. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/write-a-great-prompt-in-microsoft-365-copilot (S)
16. Microsoft Prompt Gallery in Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-prompt-gallery (S)
17. Schedule your most used Copilot prompts (Scheduled tasks in Task Hub). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/schedule-your-most-used-copilot-prompts (S)
18. Summarize an email thread with Copilot in Outlook. Microsoft Support. https://support.microsoft.com/en-us/outlook/summarize-an-email-thread-with-copilot-in-outlook (S)
19. Get email coaching with Copilot in Outlook. Microsoft Support. https://support.microsoft.com/office/email-coaching-with-copilot-in-outlook-91a3cd56-1586-4a31-85c7-2eb8cdb02405 (S)
20. Get started with Copilot in Excel (Edit, Plan and Chat only modes). Microsoft Support. https://support.microsoft.com/en-us/office/get-started-with-copilot-in-excel-d7110502-0334-4b4f-a175-a73abdfc118a (S)
21. Manage Microsoft 365 Copilot in Teams meetings and events (last updated October 26, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftteams/copilot-teams-transcription (S)
22. How to use Microsoft 365 Copilot in Teams chats and channels. Microsoft Support. https://support.microsoft.com/en-us/office/use-copilot-in-microsoft-teams-chat-and-channels-cccccca2-9dc8-49a9-ab76-b1a8ee21486c (S)
23. How to use Microsoft 365 Copilot in Teams group chats. Microsoft Support. https://support.microsoft.com/office/how-to-use-microsoft-365-copilot-in-teams-group-chats-2c613de4-cd26-4ae3-9e4b-6905d745d991 (S)
24. Create branded images, banners, and posters in the Microsoft Copilot app. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/create-branded-images-banners-and-posters-in-the-microsoft-365-copilot-app (S)
25. Frequently asked questions about Microsoft Designer. Microsoft Support. https://support.microsoft.com/en-us/designer/frequently-asked-questions-about-microsoft-designer (S)
26. Get started with Microsoft Copilot Pages. Microsoft Support. https://support.microsoft.com/en-US/microsoft-copilot/using-copilot-pages (S)
27. How Microsoft Copilot Notebooks works. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/how-microsoft-365-copilot-notebooks-works (S)
28. Microsoft Copilot Researcher agent frequently asked questions (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/faq-researcher (S)
29. Get started with Analyst in Microsoft 365 Copilot. Microsoft Support. https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-analyst-in-microsoft-365-copilot (S)
30. Overview of Loop workspaces storage and permissions (last updated June 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-workspaces-storage-permission (S)
31. Get to know Loop components. Microsoft Support. https://support.microsoft.com/en-us/loop/get-to-know-loop-components (S)
32. Welcome to Copilot in Forms. Microsoft Support. https://support.microsoft.com/en-us/Forms/welcome-to-copilot-in-forms (S)
33. Frequently asked questions about Copilot in Forms. Microsoft Support. https://support.microsoft.com/en-us/forms/frequently-asked-questions-about-copilot-in-forms (S)
34. Microsoft Places overview (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/places/places-overview (S)
35. Licensing updates extend access to advanced capabilities in Microsoft Teams (Microsoft Places changes effective April 1, 2026). Microsoft Teams Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/t5/microsoft-teams-blog/licensing-updates-extend-access-to-advanced-capabilities-in/ba-p/4488312 (S)
36. Frequently asked questions about changes coming to Topics (Viva Topics retirement). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/topics/topics-changes-faq (S)
37. Microsoft 365 Copilot connectors overview (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview (S)
38. What is the Model Context Protocol (MCP)? Model Context Protocol documentation. https://modelcontextprotocol.io/introduction (S)
39. Consume a Fabric data agent in Microsoft Copilot (last updated October 26, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/data-science/data-agent-microsoft-365-copilot (S)
40. Microsoft deployment blueprint: address oversharing (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-blueprint-oversharing (S)
41. Restricted SharePoint Search (last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/restricted-sharepoint-search (S)
42. Restrict discovery of SharePoint sites and content (Restricted Content Discovery; last updated October 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery (S)
43. Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat (label inheritance, VIEW and EXTRACT usage rights, DSPM data risk assessments; last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
44. Learn about the Microsoft 365 Copilot policy location (DLP; last updated November 10, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
45. Agents for Microsoft 365 Copilot overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/agents-overview (S)
46. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers (updated November 25, 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)
47. Draft and add content with Copilot in Word. Microsoft Support. https://support.microsoft.com/copilot-word (S)
48. Create a new presentation with Copilot in PowerPoint (Word Styles, 24 MB recommendation). Microsoft Support. https://support.microsoft.com/en-us/copilot-powerpoint (S)

# Editorial notes

**Course context and update rule**

1. This article is article 1 of 2 for the free video course "Copilot Productivity Professional" (course data: id `copilot-productivity-professional`, 20 learning units, 49 videos; unit list in `/mnt/project-files/vorbereitungskurse/copilot-20-einheiten.txt`). It covers units 1 to 10 (24 videos). Article 2 (slug `microsoft-365-copilot-agents`, units 11 to 20: agents, Cowork in practice, MCP, privacy and memory, agent control, ROI, rollout and learning center) is written separately; this article links to it and does not duplicate its content. The text never names a Microsoft exam code and states that the course is not a Microsoft certification.
2. Each unit has its own H2 in the exact form "## Unit N: <unit title>". The website embeds the unit's videos right after that H2, so the article has no YouTube link lists; videos are referred to in prose ("the first video of this unit…"). Keep the H2 titles identical to the unit list, or the embed breaks.
3. Owner instruction (relayed): the course is extended whenever new matching content appears, and this is checked every Tuesday. For this article: every Tuesday, check new m365.fm videos and blog posts that match units 1 to 10; if a video is added to a unit, mention it in prose where it adds something and, if it changes facts, update the text and the "as of" dates.
4. Outdated videos and how the text handles them (in prose under the unit H2): "Copilot is now free" (Unit 1; only Copilot Chat and the Basic experience), GPT-5 (Unit 1; now Auto model selection), Scout (Unit 2; now Autopilot), Designer (Unit 5; personal accounts, Create in the Copilot app for work accounts; the Fabric Dataflows Gen2 part is pointed to Unit 10), Viva Topics (Unit 8; retired February 2025, curation applied to SharePoint pages), BizChat, Teams Toolkit and Graph connectors (Unit 9; now Copilot Chat, Microsoft 365 Agents Toolkit and Copilot connectors). The video puF5F-2wXB0 (Unit 9) is about Copilot in Dynamics 365 with company knowledge; the text uses it only as an example of ungrounded answers. Claims made in videos but not documented by Microsoft (for example "Copilot only sees about 10% of your business", "30 minutes per day of coordination" in the Places video) are not repeated.

**Open or still-to-verify items (as of December 4, 2026)**

5. **Volatile facts to recheck before publication and monthly:** prices on [3] (the Copilot Business discount ends December 31, 2026; update the key takeaways, the price table and the FAQ on January 1, 2027), Autopilot and Code status [7][8][11], Cowork requirements [9][10], Excel modes and platform support [20], Teams chat limits (30-day default, 1,000 characters) [22], Word and PowerPoint Copilot steps [47][48], group-chat rules [23], Places licensing [34][35], write actions for federated connectors [37], Restricted Content Discovery behavior [42], Restricted SharePoint Search retirement [41], Frontier terms [14].
6. **Analyst:** [29] does not state licensing; the text does not claim one. [28] (Researcher FAQ, November 4, 2026) says admins can block Researcher and Analyst, so round 5 restored "Researcher and Analyst".
7. **Coaching by Copilot [19]:** the support page gives steps for Outlook for Windows and lists other clients under "Applies to"; it names no license. The text only quotes what the feature does.
8. **Microsoft name inconsistency:** Learn now often says "Microsoft Copilot" where older pages say "Microsoft 365 Copilot", while table headings keep "Microsoft 365 Copilot (Basic/Premium)" [1][2]. The article uses "Microsoft 365 Copilot" as the main keyword and product name and quotes Microsoft's labels where it cites them.
9. **Practical guidance without a source** is our recommendation and worded as such: the two-minute license test (except the Work label [1]), the Eisenhower routine, the digital-debt patterns (passive delegation, context poisoning, completeness bias are the video's terms), the first-connector plan, the Loop workspace steps, the data readiness checklist, the permissions review and the three worked examples.
10. **Cannibalization:** several m365.fm blog posts target narrower Copilot keywords (license types, Copilot Chat vs Microsoft 365 Copilot, Notebooks, Teams meetings). This guide links to them and targets the broad "how to use" intent. Article 2 targets agent, Cowork, governance and rollout intents; do not move those topics back here.
11. **Jump links:** TOC anchors are generated from H2 text; check that the build produces identical anchors (for example "unit-7-loop-sharepoint-or-teams").
12. **Source renumbering (round 4):** old -> new: 1-12 unchanged; 51->13, 52->14, 13->15, 14->16, 15->17, 17->18, new Outlook coaching 19, new Excel 20, 16->21, new Teams chat and channels 22, new Teams group chats 23, 21->24, 22->25, 18->26, 19->27, 23->28, 24->29, 20->30, 25->31, 26->32, 27->33, 28->34, 54->35, 29->36, 30->37, 41->38, 31->39, 32->40, 33->41, 39->42, 55->43, 45->44, 34->45, 48->46. Dropped (moved to article 2's topics): old 35-38 (Agent Builder, tool comparison, Foundry, SharePoint agents), 40 (Planner Agent), 42 (Copilot Studio MCP), 43-44 (memory, Recall), 46-47 (Agent 365, Entra Agent ID), 49 (Forrester), 50 (adoption phases), 53 (Work IQ CLI). Source numbers in review rounds 1 to 3 below refer to the old numbering.

**Schema markup suggestion (JSON-LD)**

- `TechArticle` (headline = H1, `inLanguage` en-US, author Mirko Peters with `https://www.m365.fm/entity/mirko-peters/`, `about` = `https://www.m365.fm/entity/copilot/`, `mentions` for Copilot Chat, Copilot Pages, Copilot Notebooks, Copilot connectors, Microsoft Loop).
- `Course` for the course page (provider M365.FM, `isAccessibleForFree: true`, `hasCourseInstance` online, `educationalCredentialAwarded`: "Certificate of completion from M365.FM"), with this guide and article 2 as `hasPart`.
- `VideoObject` for the embedded unit videos.
- `FAQPage` with the 12 FAQ questions (answer text without [n] references).
- `BreadcrumbList`: Home > Learn > Copilot Productivity Professional > How to Use Microsoft 365 Copilot.

**Recommended graphics**

1. The three license experiences as a three-column graphic (Chat Basic, Basic, Premium) with the data each can reach.
2. The AI layers ladder: Chat, Cowork, Code, Autopilot, with "who does the last step" and billing.
3. The four prompt elements with one example prompt broken down.
4. Teams meeting Copilot policy matrix as a decision tree.
5. Storage map: where Loop, Pages, Notebooks and Teams content lives.
6. Synced vs federated connectors diagram (index vs live MCP call).

## Review log

### Round 1: draft

- First complete draft written on December 4, 2026 from the course data (ten modules, 49 videos), English video summaries and German transcripts for the ten videos without English summaries, and 53 sources opened in this session. Word count H1 to the end of "Conclusion and first steps" (`wc -w`): 11,901. The assembled first version had about 15,400 words; it was cut to the 9,000-12,000 target by removing per-module "Further reading" lines (all posts remain in "Further reading on m365.fm"), three prompt templates, two FAQs (MCP, prompt writing; both answered in the modules), the agent-vs-chatbot table, four rows of "Common mistakes", 21 glossary terms already defined in the modules, and video-narration sentences.
- Pending reviews: fact checker, critic, SEO specialist, subject-matter expert (Microsoft 365 Copilot practitioner).

### Round 2: fact checker

- **Checked online on December 4, 2026 (39 lookups, about 120 claims):** license comparison, Work label and green shield, fair use, EDP and usage-based column [1]; availability sentence, eligible plans and Copilot Business terms [2]; all US prices and promo dates [3]; privacy quotes, semantic index and EU Data Boundary with the Anthropic exclusion [4]; web search query handling, DPA, IP address, HIPAA/EUDB, policy options and defaults [5]; Home/Code/Autopilot post, Auto quote, Autopilot private preview [7]; Scout launch, OpenClaw, Entra identity, Frontier and GitHub Copilot requirement, rename banner [8]; Cowork GA date, $0.01 per Copilot Credit, off by default, spending controls [9]; Cowork description, 15 skills, SKILL.md path, 50 skills, 25 scheduled prompts, 250,000 characters, approval quotes [10]; Code and Autopilot in Frontier [11]; Work IQ definition [12]; Prompt Gallery [14]; scheduled tasks [15]; Teams meeting policy table, defaults, E2EE, Purview retention, license [16]; Outlook summary [17]; Pages [18]; Notebooks limits, eight languages, licensing [19]; Loop storage and the two-policy rule [20]; Create module [21]; Designer [22]; Researcher [23]; Analyst [24]; Forms FAQ [27]; Places [28]; Viva Topics [29]; connectors [30]; Fabric data agent [31]; oversharing blueprint and SAM [32]; Restricted SharePoint Search [33]; agents overview [34]; Agent Builder [35]; tool comparison [36]; SharePoint agents [38]; Copilot in SharePoint [39]; Planner Agent [40]; Copilot Studio MCP [42]; Copilot memory [43]; DLP for Copilot [45]; Agent 365 [46]; Entra Agent ID [47]; Copilot Dashboard [48]; Forrester TEI [49]; Frontier terms [52]; Work IQ CLI/MCP [53]. Not re-fetched (unchanged, low risk): [6], [13], [25], [26], [37], [41], [44], [50], [51].
- **Exam codes and certification:** no Microsoft exam code in the file; the course is described as an M365.FM certificate, not a Microsoft certification (About box, FAQ, editorial note 1).
- **Corrections (old -> new):**
  - Comparison table, Agents row: Copilot Chat (Basic) "agents that use web data; pay-as-you-go agents for work data" -> "declarative agents grounded in instructions and public websites; other agents pay-as-you-go" (wording on [1]); the Basic column now carries the web-data wording instead of "Same as Copilot Chat (Basic)".
  - Price table: Copilot Business adds "$18.90 paid monthly"; Copilot Chat condition "Entra account users with an eligible Microsoft 365 subscription" -> "no additional cost for Microsoft Entra account users" (wording on [3]).
  - Web search default: "on by default in commercial tenants" -> available unless the optional connected experiences policy is disabled; user toggle location added (Settings > Personalization > Advanced) [5].
  - Frontier bullet: claim that [52] names Code and Autopilot removed; status now cited to [11]; added that only Copilot-licensed users see Frontier features [52].
  - Teams: the quote "visible only to the user who asks them" is not on [16] -> "can ask prompts that are only visible to them"; policy "On" row now states the organizer's options.
  - Researcher: unverifiable quote "designed for deep, multi-step research tasks" replaced by a paraphrase.
  - Connectors table: federated connectors are read-only, with write actions announced from October 2026 [30].
  - Three ways to build: [36] now recommends Work IQ Dev Tools (preview) as the pro-code starting point for declarative agents; added. Removed [36] from the Teams Toolkit rename note ([36] does not state the rename).
  - Copilot in SharePoint: the itemized "included" list was not on [39] -> "everyday capabilities included; advanced work (entire sites and solutions, real-time Autofill, large-scale document review) uses Copilot Credits".
  - Places: [unverified] resolved with new source [54] (licensing changes effective April 1, 2026).
  - Viva Topics: two quotes did not match [29] verbatim -> shorter exact fragment and a paraphrase.
  - Fabric: "cross-geo processing" -> "cross-geo processing and storing for AI".
  - Agent Store: [34] does not name the Agent Store; the sentence now cites [31].
  - Copilot memory: marked as preview; eDiscovery covers saved and inferred memories, not custom instructions [43].
  - Copilot Dashboard: quote "a broad approximation, not a precise measurement" is not on [48] -> exact quote "broad approximations based on the best available research rather than precise calculations"; license wording "no paid Viva Insights subscription; 50 Copilot or 50 Viva Insights licenses for all features".
  - Forrester: license cost $5.8 million -> $5.7 million; disclaimer quote corrected to "makes no assumptions as to the potential ROI that other organizations will receive" [49].
  - Limits section: [27] only covers performance evaluation in Forms; sentence now says exactly that, and the human-accountability point stands as our view.
  - Glossary Agent 365: now uses the exact "observability platform for AI" wording [46].
  - The other four [unverified] items (Copilot Actions lineage, demo figures, preview agent names "Magma"/Facilitator/Interpreter, course completion time) were reworded so that no unsupported claim remains; tags removed. Editorial notes 4 and 5 updated; source [54] added.
  - To stay inside the 12,000-word target, removed the Module 3 intro sentence and tightened four new sentences. New count 11,990.
- **Remaining open items:** Copilot Business discount ends December 31, 2026 (update on January 1, 2027); Autopilot and Code status change fast [7][11]; federated connector write actions not yet confirmed as live; Copilot memory and DLP for prompts are preview; Analyst license still not stated by Microsoft (note 7); Agent Builder entry-point label (note 6).
- **Verdict:** approved after corrections. Fact checker, December 4, 2026.

### Round 3: critic, SEO specialist, subject expert

- **Critic (reader value):** the short answer now also answers the license question (Copilot Chat included, add-on needed for your own mail, files and meetings). Removed or rewrote sentences that retold videos (Scout launch details, "second video of Module 2", "Falcon project", plugin video, Copilot Actions video, demo metrics, IT-support video, preview agent names, "correction to the video"), the Module 8 filler intro and the Module 1 privacy paragraph that Module 9 and the FAQ repeat. Example 1 now says where the citation check happens (Outlook thread summary). No em dashes, no marketing claims added.
- **SEO specialist:** meta description rewritten around the license question (153 characters); meta title unchanged (55 characters). The proposed `/en/learn/how-to-use-...` slug was replaced with the published URL https://www.m365.fm/learn/course/copilot-productivity-professional/how-to-use-microsoft-365-copilot/, and the "[Editor: ...]" course placeholder with the course page https://www.m365.fm/learn/course/copilot-productivity-professional/ (linked from the About box, the certification FAQ, the first-steps checklist and "Further reading"). Editorial note 14 and the BreadcrumbList suggestion updated. FAQ "Is Microsoft 365 Copilot free?" now reads "Is Microsoft 365 Copilot free, and which license do I need?". Entity links in "Further reading" cut from 34 to 16 core terms; the 30 blog posts stay. Glossary entries for Auto and Microsoft Foundry removed (defined in the modules). H1 > H2 > H3 hierarchy and TOC anchors unchanged.
- **Subject expert (Microsoft 365 Copilot):** advice on governance, oversharing, Restricted SharePoint Search, Restricted Content Discovery, Agent Builder, Copilot Studio, MCP, Cowork approvals and the 90-day plan is sound. Gaps closed with one new source [55] (Purview for Microsoft 365 Copilot, checked online December 4, 2026): two control rows (DSPM data risk assessments for oversharing; sensitivity label inheritance and the VIEW and EXTRACT usage rights for encrypted files), a default-label tip, [55] added to the Purview control point and to the day 1 to 30 oversharing review (SAM reports or a Purview data risk assessment). Example 2 now warns that employees without the add-on can use a SharePoint-grounded agent only with pay-as-you-go billing [1]. One web lookup plus one page fetch.
- **Exam codes and certification:** none in the file; the course is described as an M365.FM certificate, not a Microsoft certification.
- **Word count:** `wc -w` on H1 through the end of "Conclusion and first steps": 11,987 (round 2: 11,990).
- **Sign-off:** Critic: satisfied. SEO specialist: satisfied. Subject expert: satisfied. Open before publication: author bio placeholder in the author box; volatile facts in note 4 (Copilot Business discount ends December 31, 2026).

### Round 4: split into two articles, 20 units (draft)

- **Scope change (December 4, 2026):** the course now has 20 learning units and two articles. This file was rewritten as article 1 (units 1 to 10). Article 2 (slug `microsoft-365-copilot-agents`, units 11 to 20) is written in parallel by another writer. Old modules 1 to 5 were split into units 1 to 10; old modules 6 to 10 (agents, Agent Builder walkthrough, SharePoint agents, Planner, Cowork details, context engineering, MCP, privacy and memory, agent governance, ROI, Forrester, 90-day rollout, learning center) and the Cowork worked example were removed and are linked to article 2 instead.
- **Structure:** one H2 per unit in the exact form "## Unit N: <unit title>" with the titles from the unit list; all "Watch in the course" link lists removed because the site embeds each unit's videos after its H2. Videos are referred to in prose, with outdated ones flagged (editorial note 4). New per-unit material: two-minute license test, settings table (Unit 1); "who does the last step" comparison and a layer-by-task table (Unit 2); prompt chains for inbox and Excel, Coaching by Copilot, Excel modes, 12 templates (Unit 3); Eisenhower routine, digital-debt patterns, measuring faster vs smarter (Unit 4); Teams chats, channels and group chats, visuals workflow (Unit 5); Page and notebook setup steps, Researcher and Analyst, decision table (Unit 6); storage table, Loop workspace steps (Unit 7); Forms survey steps, Places readiness, knowledge curation after Viva Topics (Unit 8); first-connector plan, connectors vs agents table (Unit 9); Fabric data agent start, permissions review, admin controls table (Unit 10); a unit checklist at the end of each unit. Worked examples 2 and 3 are new (Forms-Excel-Page feedback loop; library cleanup). FAQ: 14 questions (new: Copilot vs Cowork vs Autopilot, group chat without license, how to build an agent with a link to article 2). New section "Next: article 2 on agents, Cowork and rollout".
- **New sources opened this round (WebSearch plus WebFetch, December 4, 2026):** [19] Coaching by Copilot in Outlook (tone, clarity, reader sentiment; steps for Outlook for Windows); [20] Get started with Copilot in Excel (Copilot icon lower right; Edit default, Plan, Chat only quotes; platform support); [22] Copilot in Teams chats and channels (Open Copilot; 30-day default history; 1,000-character minimum for thread summaries; cannot summarize images, Loop components or files; suggested prompts); [23] Copilot in Teams group chats (Add agents and bots or @mention; shared responses and private preview; license needed to ask; disabled in meeting chats and self-chats). All other facts reuse claims verified in rounds 2 and 3, renumbered (editorial note 12). Correction: "Admins can block both agents" narrowed to Researcher, because [29] does not state it for Analyst.
- **Links:** course page linked 3 times in the body (About box, certification FAQ, first steps) plus "Further reading"; article 2 linked in the About box, Units 2, 4, 9 (twice) and 10, the agent FAQ, the "Next" section and "Further reading". Internal blog and entity links cut from 46 to 20 (14 posts, 6 entities) and limited to units 1 to 10 topics.
- **Exam codes and certification:** none in the file; the course is described as an M365.FM certificate, not a Microsoft certification (About box, FAQ, Further reading, editorial note 1).
- **Style:** plain US English, short sentences, no em dashes in the article body.
- **Word count:** `wc -w` on H1 through the end of "Conclusion and first steps": 11980. The first assembled draft had 12,605 words; cut by shortening the Unit 2 budget part, the meeting prompt chain (covered by templates), the meeting prompt list, the Page steps, the Places checklist, the measuring paragraph and Example 2, and by removing two FAQs (Pages vs Notebooks; wrong answers), four glossary entries already defined in the units, the connector question list, two "Common mistakes" rows and one critique paragraph.
- **Pending reviews:** fact checker (new sources [19], [20], [22], [23] and unit-level wording), critic, SEO specialist (H2 anchors, overlap with article 2), subject-matter expert.

### Round 5: fact check 2026-12-04

- **Checked online on December 4, 2026 (about 95 claims, 27 pages fetched):** prices and Copilot Business promo terms [3]; E7 availability sentence, eligible plans, Business 300-user cap [2]; license comparison table, foundations, Work label [1]; Home, Code, Autopilot, Auto quote and status [7][11]; Scout launch, OpenClaw, Entra identity, rename banner [8]; Cowork GA date, $0.01 PayGo credit, off by default, spending controls, USL [9]; Cowork quotes, schedules and triggers [10]; web search policy and defaults [5]; Frontier [14]; scheduled tasks [17]; Excel modes [20]; Teams meeting policy table and quotes [21]; Teams chats and group chats [22][23]; Create and Designer [24][25]; Pages [26]; Notebooks limits and licensing [27]; Researcher and Analyst [28][29]; Places licensing [35]; connectors [37]; Fabric data agent [39]; oversharing blueprint and SAM [40]; Restricted SharePoint Search [41]; Restricted Content Discovery [42]; Purview [43]; DLP for Copilot and Cowork [44]; Copilot Dashboard [46]. All other claims carried over from rounds 2 to 4.
- **Corrections:** Frontier row now says only Copilot-related Frontier features need a Copilot license [14]; Researcher FAQ now names Researcher and Analyst as blockable, text restored [28]; Restricted Content Discovery row and glossary now describe it as limiting discovery in organization-wide search and Copilot responses without changing permissions, and source [42] replaced by the Restricted Content Discovery page (the Copilot in SharePoint page only said Copilot and AI actions do not appear on the site); federated connector write actions reworded as "announced for early October 2026, check your tenant" [37].
- **Still open:** whether federated connector write actions are live (page still says "will be available starting early October 2026"); Code status ([7] says broad availability "in the coming weeks", [11] still says Frontier); Copilot Business discount ends December 31, 2026; the agents row in [1] now reads the same for Copilot Chat (Basic) and Microsoft 365 Copilot (Basic), while the declarative-agent wording in our table comes from the text section of the same page.

### Round 6: critic/SEO/expert 2026-12-04

- **Critic:** the inbox chain no longer repeats templates 1 and 3 word for word (it points to them); Unit 10 intro tightened; license wording made consistent ("Microsoft 365 Copilot license" outside quotes) for scheduled tasks and Notebooks; scheduled-tasks sentence reworded.
- **SEO:** meta description rewritten as an action-led sentence with the main keyword and Outlook, Teams, Word and Excel (154 characters); meta title unchanged (57 characters). H2 "Common mistakes and how to avoid them" renamed "Common mistakes when using Microsoft 365 Copilot" (TOC anchor updated to `#common-mistakes-when-using-microsoft-365-copilot`). Secondary keywords add Copilot in Word and Copilot in PowerPoint. FAQ count corrected from 14 to 12 in the competitive analysis and the FAQPage schema note. Course page and article 2 links checked; unit H2s unchanged.
- **Subject expert:** gap closed for the main keyword: Word and PowerPoint had no how-to steps. Unit 3 now has a "Document chain (Word to PowerPoint)" with two new sources checked online December 4, 2026: [47] Draft and add content with Copilot in Word (Copilot in the bottom-right corner, "/" to reference a file, Generate) and [48] Create a new presentation with Copilot in PowerPoint (Word Styles help Copilot understand structure, works best with Word files under 24 MB). No other factual changes; rounds 2 and 5 claims left as checked.
- **Exam codes, em dashes, YouTube link lists:** none.
- **Word count:** `wc -w` on H1 through the end of "Conclusion and first steps": 12098 (round 5: 12009).
- **Still open:** author bio placeholder; Copilot Business discount ends December 31, 2026; federated connector write actions and Code status (see round 5).
