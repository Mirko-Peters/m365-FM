# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot in Power Apps: The New AI Tools for Makers (2026) (57 characters) |
| Meta description | How Copilot in Power Apps builds apps, tables and Power Fx formulas in 2026: plans, generative pages, the authoring agent and what retired. (139 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/copilot-in-power-apps/` |
| Main keyword | Copilot in Power Apps |
| Search intent | Orientation and first steps: "Which AI tools does Power Apps have for makers right now, which one do I use for my first app or formula, and what is preview, retired or region-limited?" Audience: new makers and Microsoft 365 power users |
| Secondary keywords | Power Apps Copilot create app, Power Fx Copilot formula bar, generative pages Power Apps, plans in Power Apps, canvas authoring agent, Power Apps vibe retirement, explain formula Copilot, AI app builder Power Apps |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,514 (H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Copilot in Power Apps generative pages model-driven apps Microsoft Learn 2026" and "Copilot in Power Apps 2026 generative pages plans authoring agent guide". The first pages hold the Microsoft Learn landing page "Copilot and AI features in Power Apps", Learn articles on Copilot for app users and generative pages, monthly "What's new in Power Platform" posts on the Microsoft Power Platform blog (February to September 2026), the 2026 release wave 1 plan, a Tech Community post on building generative pages, and a user group article on "Copilot-first design" with plans, generative pages and the vibe experience.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn landing page and feature articles | 500 to 3,000 each | official steps and limits | split over a dozen pages; app-user features and maker features mixed |
| Power Platform blog posts | 1,500 to 4,000 | announcements, screenshots | marketing tone; no "which tool when"; older posts still promote retired tools |
| Community articles | 1,000 to 2,000 | first impressions | still recommend Power Apps vibe, which is retiring in December 2026 |

**Gaps this article fills:** No current page lists the maker AI tools in one place with their December 2026 status. Several ranking pages still send beginners to "Edit with Copilot" (removed in January 2026) or to Power Apps vibe (editing ended November 30, 2026). This article gives one table of tools, status and region limits, a simple decision path for a first app and a first formula, two worked examples and the governance basics. AI that fills data inside apps (prompt columns, form fill) is unit 13; agents are units 14 to 17.

---

# Copilot in Power Apps: Build Apps and Formulas With the New AI Tools

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Copilot in Power Apps lets you describe an app, a table or a formula in plain language and have AI build a first version. As of December 2026, the main maker tools are **Start with data** and **plans** for tables and whole solutions, **Copilot in the formula bar** for Power Fx, **generative pages** for AI-built pages in model-driven apps, and the **authoring agent** for canvas apps (preview, United States only) [2][3][4][5][7]. Two older tools are gone or going: "Edit your app with Copilot" was removed in January 2026, and Power Apps vibe apps can no longer be accessed after December 31, 2026 [8][9].

> **Key takeaways**
> - Start with data first. Copilot creates Dataverse tables from a sentence, and you review them before an app is built [2].
> - Copilot in the formula bar can **explain** a formula, **generate** one from a `//` comment, and **create** one from a request (preview). It works on one control and one property at a time [3].
> - Generative pages turn a description into React code inside a model-driven app. You can link up to six Dataverse tables per page, and the maker experience needs no extra AI credits [5].
> - Many AI features depend on region and language. In-browser generative pages work in four regions; the canvas authoring agent only in the United States and in English [5][7].
> - The AI output is a draft. Microsoft says you are "ultimately responsible for validating the code" [5].

> **About this unit:** This is unit 12 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you learn to build apps and formulas with Copilot and the new AI tools. The previous unit covered [personalized emails, Dynamics 365 and Logic Apps](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-vs-logic-apps/). The next unit covers [AI data entry and AI-first design](https://www.m365.fm/learn/course/power-platform-foundations/ai-first-app-design/).

## What the two videos say, and what changed since

The first video in this unit presents "four AI tools" that change how Power Platform solutions are built: Dataverse prompt columns, the AI form filler in model-driven apps, generative pages, and Copilot Studio agents that hand work to other agents. Its message is that you describe intent instead of writing every formula by hand.

The second video goes further. It argues that pixel-by-pixel canvas design created fragile layouts and "formula spaghetti", and that generative pages, which build React-based pages from your Dataverse tables, replace that work. It calls canvas useful "only for quick prototypes".

Both videos get the direction right. AI now does a large part of the first draft. Three points need an update for December 2026:

- **Canvas is not retired.** In October 2026 Microsoft documented a new authoring agent that builds canvas apps, screens and Power Fx formulas inside Power Apps Studio [7]. The result "is a regular canvas app" [7]. Canvas apps remain a supported app type.
- **Some AI tools did not last.** "Edit your app with Copilot" was announced for removal starting January 6, 2026, with plans as the replacement [8]. Power Apps vibe, the all-in-one AI workspace, is retiring at the end of 2026 [9].
- **This unit focuses on building.** Prompt columns and form fill put AI inside your app's data. They are the topic of [unit 13](https://www.m365.fm/learn/course/power-platform-foundations/ai-first-app-design/). Agents in Copilot Studio start in [unit 14](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/).

The videos also quote numbers such as "70 to 80 percent less manual form work" and "a few days in canvas versus minutes with generative pages". Microsoft does not publish these figures. Treat them as the presenter's estimates.

## The maker AI tools at a glance (December 2026)

| Tool | What it builds | Where you find it | Status, as of December 2026 |
|---|---|---|---|
| Start with data (Copilot) | Dataverse tables and relationships, then an app | make.powerapps.com > **Start with data** > **Create new data** [2] | Documented, Copilot overview marks some features preview [1] |
| Plans | A whole solution: tables, apps, flows, process diagrams | Power Apps home page [4] | Generally available, on by default [4] |
| Copilot in the formula bar | Power Fx formulas and explanations | Power Apps Studio, dropdown next to **fx** [3] | Explain and comment-to-formula available; **Create a formula** in preview [3] |
| Generative pages | AI-built React pages in model-driven apps | App designer > **Add page** > **Generative page** [5] | In-browser in US, Great Britain, Australia, Singapore; some parts preview [5] |
| Generative pages with code tools | Several pages plus tables from your own IDE | GitHub Copilot CLI and similar tools [6] | Microsoft's recommended path, worldwide on public clouds [6] |
| Canvas authoring agent | A full canvas app from a description | Power Apps Studio left rail > **Authoring agent** [7] | Preview, United States only, English only [7] |
| Edit your app with Copilot | Changes to canvas apps by chat | Power Apps Studio | Removed starting January 6, 2026 [8] |
| Power Apps vibe | App, data and plan in one AI workspace | vibe.powerapps.com | Retiring; editing ended November 30, 2026; no access after December 31, 2026 [9][10] |

A word on terms. **Copilot for makers** helps you build. **Copilot for app users** helps the people who use your app, for example a chat pane in a model-driven app that answers questions about the data. That user-side chat "is generally available in Dynamics 365 apps, but remains a preview feature in Power Apps" [11]. In environments without Dynamics 365 apps it has been deprecated since January 2026, and Microsoft 365 Copilot is the recommended replacement [14]. This unit is about the maker side.

## Before you start: is Copilot turned on for you?

Copilot features can be on, off, or simply unavailable in your region. Check three things.

**1. Tenant and environment settings.** Microsoft explains that generally available Copilot features "are on by default and can't be turned off except by Microsoft Support" [1]. Preview features are also on by default, but an admin can turn them off [1]:

- For one environment: Power Platform admin center > **Environments** > select the environment > **Settings** > **Features** > **Copilot** toggle [1].
- For the tenant: Power Platform admin center > **Settings** (Tenant settings) > **Copilot in Power Apps (preview)** [1].

Turning off Copilot for the tenant affects makers only. It does not turn off the Copilot control in canvas apps or Copilot for model-driven apps [1].

**2. Dataverse and permissions.** Start with data needs a Dataverse database in the environment and the System Customizer role [2]. Plans need a Dataverse database too [4]. If you lack permissions, both tools offer to move you to your own developer environment [2][4]. Since November 15, 2026, new developer environments must be Managed Environments, so this works only if your admin allows it, for example through environment routing [14]. Such an environment is a good place to learn, and [unit 6](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/) explains Dataverse basics.

**3. Region and language.** Depending on where your environment lives, an admin might need to allow data movement across regions for generative AI features [2][11]. Some tools work only in certain regions or only in English (see the table above).

If a button you see in a video is missing in your tenant, one of these three is usually the reason.

## Build your first app with Copilot

### Option A: Start with data

This is the quickest way to see Copilot build something real. Microsoft's own walkthrough uses a hotel housekeeping tracker [2]:

1. Sign in to make.powerapps.com.
2. On the home screen, select **Start with data**, then **Create new data**.
3. In the Copilot panel, describe your data. Microsoft's sample prompt: *"Create tables to track hotel housekeeping tasks including room numbers, task types, staff assignments, and task status"* [2].
4. Review the tables and relationships Copilot proposes in the **Create new tables** workspace. You can add a table, add an existing table, view the data, create relationships or remove a table [2].
5. Ask for changes in plain words. Microsoft's example: *"Add columns to track start and end time"*, which adds **Start Time** and **End Time** columns [2].
6. Select **Save and open app**. This "creates draft tables and relationships, then opens your app for editing" [2].

The Copilot panel offers three starting modes: **Create** (describe tables, columns, rows and relationships), **Import data** (from Excel, CSV or SharePoint lists) and **Change** [2].

**Beginner tip:** spend most of your time in step 4. A good data model is the part AI cannot fix later. Check the column types, the required fields and the relationships before you open the app.

### Option B: Plans for a whole solution

Plans are the bigger tool. Microsoft calls them "a copilot-first development tool" where you describe a business use case, add images such as process diagrams or screenshots of old apps, and get "a complete Power Platform solution" [4]. Plans are generally available and enabled by default [4].

Use plans when your idea has several parts: a request app for employees, a review app for managers, a flow that sends notifications, and a process diagram to agree with the business. Use Start with data when you only need tables and one app.

Who can see the plans entry point: System Administrator, System Customizer, and Environment Maker. Environment Makers "are redirected to their own developer environment when they save tables" [4], if a managed developer environment is available to them [14].

Microsoft's FAQ on generative pages adds a useful hint: there is "currently no direct integration between plans and generative pages", but you can use plans to define tables and apps and then add generative pages in the model-driven app designer [5].

### Option C: The canvas authoring agent (preview, US only)

If you work in the United States and your admin has enabled it, the authoring agent builds a canvas app inside Power Apps Studio [7]. It works in three stages:

1. **Describe.** You write who uses the app, what they need to do and which data they use. Microsoft advises: "Describe users and tasks, not just screens" and "Add your data first" [7].
2. **Approve a plan.** The agent shows a **Canvas App Plan** with screens, data use and assumptions. You choose **Yes, continue** or **Suggest changes** [7].
3. **Let it build.** The agent writes screens, controls and Power Fx formulas, checks its work and fixes errors it finds. It uses responsive containers, modern controls and descriptive control names [7].

Know the limits before you try it [7]:

- It needs a GitHub account, and "GitHub bills that account for usage". An admin must enable **Agentic Coauthoring in Power Apps using GitHub** in tenant settings.
- It cannot add data, add images, or save, publish or share the app. You do those steps.
- It is available only in the United States and only in English.

This is the tool that answers the second video's complaint about pixel work. You still get a canvas app, but you no longer drag every control by hand.

## Write and understand Power Fx with Copilot

Formulas are where most beginners get stuck. [Unit 2](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/) introduced Power Fx. Copilot in the formula bar helps in three ways [3].

### Explain a formula

1. Select a control and a property, for example a label's **Text**.
2. In the formula bar, open the dropdown next to **fx** and select **Explain this formula**.
3. To explain only part of it, highlight that part and choose **Explain this selection** [3].

You can copy the explanation into the formula as a comment. That makes apps much easier to hand over. Limits: explanations are capped at 5,000 characters, and Copilot recognizes only default properties and does not recognize user-defined functions [3].

### Generate a formula from a comment

1. In the formula bar, type a comment starting with `//` or `/*`, for example `// show the number of open tasks for the signed-in user`.
2. Wait a few seconds, or press **Enter**.
3. Press **Tab** to accept the suggestion [3].

Microsoft recommends putting control names in quotes, such as `"Button1.text"`, and keeping the comment as documentation [3]. If no suggestion appears, rephrase the comment.

### Create a formula from a request (preview)

From the same dropdown, **Create a formula** takes a request like *"show today's day of the week"*, and you select **Apply** to insert the result [3]. It is on by default; you can turn it off under **Settings** > **Updates** > **Preview** > **Copilot for formulas** [3].

### What formula Copilot cannot do

The limits are worth reading slowly, because they explain most "Copilot gave me nonsense" moments [3]:

| Limit | What it means for you |
|---|---|
| Works on one control and one property | It will not change other controls to make your idea work |
| Ignores the existing formula | It writes from scratch; paste the parts you want to keep yourself |
| Only general Power Fx functions in comments | Power Apps-specific functions such as `Navigate()` are not generated from comments |
| No user-defined functions | Your own named functions are invisible to it |
| Language support | Explain and comment-to-formula work in about 20 languages; **Create a formula** only in US English [3] |

Microsoft's note applies to every suggestion: "AI-generated content can be inaccurate, so check it for accuracy" [3].

## Generative pages: describe a page, get React code

Generative pages are the tool both videos are most excited about, and for good reason. They live in **model-driven apps**. You describe a page, pick up to six Dataverse tables, and the app agent "generates React code that covers both the front-end user experience" and "the corresponding business logic" [5]. [Unit 3](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/) explains model-driven apps if you need a refresher.

### Two ways to build them

| | In-browser in Power Apps | AI code generation tools |
|---|---|---|
| Where | make.powerapps.com, model-driven app designer [5] | Your own IDE with a tool such as GitHub Copilot CLI [6] |
| Regions | United States, Great Britain, Australia, Singapore [5] | Worldwide on public clouds [6] |
| Best for | Makers who want to stay in the browser [5] | Makers and developers comfortable with Node.js and the command line [6] |
| Scope per run | One page at a time | Several pages, supporting tables and app placement in one run [6] |
| Microsoft's advice | Supported | "Recommended" [5][6] |

For a beginner the in-browser path is the natural start, if your environment is in one of the four regions.

### Create a page in the browser

1. Open a model-driven app for editing in make.powerapps.com.
2. Select **Add page** > **Generative page** > **Describe a page** [5].
3. Describe the page. Microsoft's example: *"Build a page showing Account records as a gallery of cards using a modern look and feel"* with name, image, website, email and phone [5].
4. Select **Add data** > **Add table** to link Dataverse tables, up to six [5]. Optionally attach an image, such as "a rough napkin sketch", to guide the layout [5].
5. Generate, then check the **Preview** tab [5].

### Refine, check and publish

After the first version you have several tools [5]:

- **Chat** with the app agent to fix errors or add features.
- **Code** tab: view the generated code and edit it by hand. Save commits your edits "as a new iteration".
- **Compare**: from the second iteration in a session, see a code diff between the current and the previous iteration.
- **Add screenshot**: attach a picture of the current preview to your next request, which helps with visual fixes.
- **Accessibility assistant**: scans the code after each iteration; **Auto fix** passes violations back to the agent.
- **Save and Publish**: publishes all pending changes in the app, including generative pages.

The second video describes every change as a "reversible diff". The documented reality is a little more modest: you can compare iterations and discard manual edits with **Cancel** [5]. Keep your own notes of prompts that worked.

### Limits to know

As of December 2026 [5]:

- Up to six Dataverse tables per page. Power Platform connectors and custom APIs are supported in preview.
- Prompts up to 50,000 characters; in-browser prompting only in US English.
- "Collaboration isn't supported." One maker per page at a time.
- A fixed list of supported column types, including text, numbers, dates, choice, lookup, image and Yes/No.
- Pages are solution-aware. When you move them to another environment, "only the first prompt and published code are available"; the full agent conversation does not move with the page.

### Cost

Microsoft's FAQ says: "the maker experience for generative pages (and plans) don't require any additional AI or message credits" [5]. One exception: connecting a GitHub account to use extra AI models in the designer is a preview option, and it "consumes GitHub AI Credits" billed to that GitHub account [5]. Running a model-driven app still needs the right Power Apps license for your users. Power Apps Premium is listed at $20.00 per user per month, paid yearly, as of December 2026 [12]; it rises to $22.00 for new purchases and renewals from January 1, 2027 [13].

## Power Apps vibe: what to do before December 31, 2026

If you followed a 2025 tutorial, you may have built something in **Power Apps vibe**, the workspace at vibe.powerapps.com that created a plan, data and an app from one prompt. Microsoft's notice is clear [9][10]:

- **Through November 30, 2026:** edit, migrate or download your vibe apps.
- **December 1 to 31, 2026:** migrate or download only. Editing is no longer available.
- **After December 31, 2026:** you can no longer access your vibe apps.

Two migration paths exist [10]:

| | One-click migration | Manual migration |
|---|---|---|
| Start | **Migrate app** in Power Apps vibe | Download the source code |
| New home | Apps in Copilot Studio | Apps in Copilot Studio or Copilot Cowork |
| Prompt needed | No | Yes, with the .zip attached |
| Billing | Copilot Credits | Copilot Credits |

With one-click migration, screens, navigation, components and logic move over, Dataverse tables and SharePoint lists stay where they are, and data connections are reconnected automatically. Sharing and app links are not carried over, so you share the new app again after publishing [10]. One-click migration is only available to people who can edit the app, which is "usually the app's original author" [10].

**Do this now** if anyone in your team built a vibe app: find the author, migrate or download before December 31, and test the new app against the original before you switch users over.

## Worked example 1: an equipment loan app in one afternoon

**Goal.** A small IT team wants to track laptops lent to staff: which device, who has it, when it is due back.

1. **Data first.** In **Start with data**, the maker types: *"Create tables to track laptop loans with device, serial number, borrower, loan date, due date and return status"*. Copilot proposes a Devices table and a Loans table [2].
2. **Review.** The maker checks that **Due date** is a date column, makes **Serial number** required, and asks Copilot to *"add a column for the condition of the device on return"* [2].
3. **Open the app.** **Save and open app** creates the tables and opens a canvas app [2].
4. **A formula with Copilot.** On the overdue label, the maker types `// count loans where due date is before today and return status is not returned` and accepts the suggestion with **Tab** [3]. Then **Explain this formula** confirms what it does, and the explanation goes into the formula as a comment [3].
5. **Check by hand.** The maker tests with three sample loans, one of them overdue, before sharing.

**What AI did:** tables, relationships, a first app and one formula. **What the maker did:** column types, required fields, a test and the decision to share. Sharing and permissions are explained in [unit 9](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/).

## Worked example 2: a dashboard page in a model-driven app

**Goal.** A service team uses a model-driven app for internal requests. The manager wants one page with open requests by category and a list of the oldest ones.

1. In the app designer: **Add page** > **Generative page** > **Describe a page** [5].
2. Prompt: *"Build a dashboard page for open requests. Show a bar chart of open requests by category, and below it a sortable list of the 20 oldest open requests with title, category, owner and created date. Add a filter by category."*
3. **Add table**: Requests and Categories (two of the six allowed) [5].
4. The first version shows the chart but the list is not sorted. The maker asks the agent to *"sort the list by created date, oldest first"*, then uses **Compare** to see what changed in the code [5].
5. The **Accessibility assistant** flags low contrast on the chart labels. **Auto fix** passes it to the agent [5].
6. **Save and Publish** [5]. Later, the app goes into a solution to move to production. The team knows the conversation history stays behind and keeps the final prompt in their documentation [5].

**What to watch:** test the page with a user who has a limited security role, not only with your maker account, and confirm that each person sees only the rows they should. [Unit 9](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/) explains security roles.

## Which tool when: a simple decision path

1. **Do you need tables first?** Yes: **Start with data** for one app, **plans** for several apps and flows [2][4].
2. **Is it a canvas app?** Build it with the authoring agent if you are in the US and it is enabled [7]; otherwise build from the app Copilot created or from a blank canvas, and use formula Copilot for the logic [3].
3. **Is it a model-driven app that needs a custom page?** Use a **generative page** [5]. If you outgrow the browser, a developer can use code generation tools [6].
4. **Stuck on a formula?** **Explain this formula** first, then a `//` comment [3].
5. **Did you build in vibe?** Migrate before December 31, 2026 [9][10].
6. **Want AI inside the app for users?** That is unit 13 and the agent units after it.

## Common mistakes

- **Accepting the first data model.** Wrong column types and missing relationships cost far more later than a ten-minute review now.
- **Expecting a tool that is not in your region.** Check the region notes before you plan a project around a preview [5][7].
- **Asking formula Copilot to change the whole app.** It works on one property at a time and ignores the existing formula [3].
- **Shipping AI code unchecked.** Microsoft states you are responsible for validating generated code against your standards [5].
- **Two makers on one generative page.** Collaboration is not supported [5].
- **Building production apps on preview features.** Preview features "aren't meant for production use" [1][7].
- **Forgetting vibe apps.** After December 31, 2026 they are gone [9].

## Limits and licensing (as of December 2026)

- **Copilot features:** generally available ones are on by default; preview ones can be turned off per environment or tenant [1].
- **Plans:** generally available; Dataverse required [4].
- **Generative pages:** up to six tables per page, 50,000-character prompts, in-browser in four regions, US English prompts; no extra AI credits for the maker experience [5].
- **Canvas authoring agent:** preview, United States and English only, GitHub account required and billed by GitHub [7].
- **Formula Copilot:** explanations up to 5,000 characters; **Create a formula** in preview and US English only [3].
- **Copilot for app users in model-driven apps:** generally available in Dynamics 365 apps; preview in Power Apps and deprecated outside Dynamics 365 environments, replaced by Microsoft 365 Copilot [11][14].
- **Power Apps vibe:** no access after December 31, 2026; migrated apps bill in Copilot Credits [9][10].
- **Price:** Power Apps Premium $20.00 per user per month, paid yearly [12]; $22.00 from January 1, 2027 [13].

## FAQ

### What is Copilot in Power Apps?

A set of AI features that build tables, apps, pages and Power Fx formulas from natural language. Microsoft describes it as a way to "quickly build apps using natural language" [1].

### How do I create an app with Copilot in Power Apps?

On the Power Apps home page, select **Start with data** > **Create new data**, describe your data, review the tables, and select **Save and open app** [2]. For bigger solutions, use plans [4].

### Can Copilot write Power Fx formulas?

Yes. In the formula bar it can explain a formula, generate one from a `//` comment, and create one from a request (preview) [3].

### What are generative pages in Power Apps?

AI-built pages in model-driven apps. You describe the page, link up to six Dataverse tables, and the agent generates React code you can refine and publish [5].

### Is Power Apps vibe being retired?

Yes. Editing ended November 30, 2026, and vibe apps cannot be accessed after December 31, 2026. Migrate them to Copilot Studio or Copilot Cowork [9][10].

### Why don't I see Copilot in Power Apps?

An admin may have turned off preview features, your environment may lack Dataverse or the right role, or the feature may not be available in your region or language [1][2][5].

### Do canvas apps still matter?

Yes. Microsoft added an authoring agent in 2026 that builds regular canvas apps [7]. Canvas apps remain a supported app type.

## Conclusion and next steps

The new AI tools change where your time goes. Copilot drafts tables, apps, pages and formulas in minutes. Your job moves to the parts AI cannot judge: a clean data model, the right app type, security, and testing before you share. Choose the tool by the job, check what is preview and region-limited, and keep a human review in every step.

Next steps:

1. Check with your admin that Copilot is enabled in an environment where you may build, such as a managed developer environment.
2. Build a small app with **Start with data** and review every column.
3. Use **Explain this formula** on the most complex formula you own.
4. If you have a model-driven app, try one generative page.
5. Ask your team whether anyone has a Power Apps vibe app, and migrate it before December 31, 2026.

The next unit, [AI data entry and AI-first design](https://www.m365.fm/learn/course/power-platform-foundations/ai-first-app-design/), shows how to let AI fill in data inside your apps and how to design for answers that are not always the same. All units are on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

Related on m365.fm: [Copilot in Power Apps](https://www.m365.fm/entity/copilot-in-power-apps/) · [Power Apps vibe](https://www.m365.fm/entity/power-apps-vibe/) · [Power Fx](https://www.m365.fm/entity/power-fx/) · [Dataverse](https://www.m365.fm/entity/dataverse/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates from the page's `ms.date` metadata. Sources marked (GitHub) were read from the public Microsoft Learn source files on raw.githubusercontent.com/MicrosoftDocs/powerapps-docs because the shared web fetch budget was used up; the URL given is the published Learn page.

1. Copilot in Power Apps overview (last updated January 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-overview (S, GitHub)
2. Build apps through conversation with Copilot (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-conversations-create-app (S, GitHub)
3. Use Copilot to create and edit Power Fx formulas (last updated January 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-formulas-formulabar (S, GitHub)
4. Plans in Power Apps overview (last updated August 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/plan-designer/plan-designer (S, GitHub)
5. Build generative pages in model-driven apps (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/generative-pages (S, GitHub)
6. Create and edit generative pages with AI code generation tools (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/generative-page-external-tools (S, GitHub)
7. Build canvas apps with the authoring agent in Power Apps canvas studio (preview) (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/canvas-authoring-agent (S, GitHub)
8. Edit your app with Copilot in Power Apps Studio (preview) (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-edit-app (S, GitHub)
9. Overview of the new Power Apps vibe experience (preview) (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/vibe/overview (S, GitHub)
10. Migrate apps created from Power Apps vibe (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/vibe/migrate-apps (S, GitHub)
11. Add Copilot for app users in model-driven apps (last updated January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-ai-copilot (S, GitHub)
12. Power Apps pricing (US). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing (S)
13. Power Apps Premium price update, effective January 1, 2027 (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
14. Important changes (deprecations) coming in Power Platform, sections "Deprecation of unmanaged developer environments and the Power Apps Developer Plan" and "Deprecation of Copilot chat in model-driven apps" (last updated November 23, 2026, per unit 1). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (Round A, GitHub)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 12 "New AI tools for makers". Videos: Mso_B4U4wpo "Power Platform AI Tools: Prompt Columns, Agents and More" and wf4jylkKx1M "Generative Pages vs Canvas Apps in Power Apps". German transcripts and English summaries from `data/video_seo/en.json.gz` reviewed.
- Video flags (in the text): "Canvas only for quick prototypes" contradicted by the October 2026 canvas authoring agent [7]; "reversible diff for every change" overstated, docs describe Compare and Cancel [5]; "70 to 80 percent less form work" and "days vs minutes" not published by Microsoft. The form filler names in the video ("FormAssist", "SmartPaste") and prompt columns are left to unit 13; child agents to units 14 to 17.
- Boundaries: unit 3 (app types), unit 4 (code apps; vibe-to-code-app conversion not covered here), unit 6 (Dataverse), unit 9 (security), unit 13 (AI in data), units 14 to 17 (agents).
- Not from a source: both worked examples (illustrative; prompts invented), the decision path, the "do this now" advice for vibe apps.
- Price check: the US pricing page [12] shows $20.00; the Licensing News post [13] announces $22.00 from January 1, 2027 (same as units 1 and 9). Recheck in January 2027.
- Volatile: preview status and regions [5][7], vibe dates [9][10], formula Copilot languages [3], price [12][13], developer environment rules [14].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the German transcripts of both videos and the sources above, all opened today. WebFetch budget ran out; Learn pages read from the MicrosoftDocs GitHub source files (noted in Sources).
- Internal links checked: course page (3x), units 2, 3, 6, 9, 11, 13, 14 (slug list); entities copilot-in-power-apps, power-apps-vibe, power-fx, dataverse, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4409.
- Open: $22 price change from 2027 not confirmed on the pricing page.

### Round A: fact check 2026-12-04

- Fallback: the shared WebFetch budget was used up (rate limit on the first fetch), so Learn sources were read via curl from the MicrosoftDocs source files on raw.githubusercontent.com (power-automate-docs, powerapps-docs, power-platform).
- Confirmed in source files: Power Apps vibe dates (editing through November 30, 2026, no access after December 31, 2026) [9][10]; canvas authoring agent preview, United States and English only, GitHub account billed by GitHub, tenant setting "Agentic Coauthoring in Power Apps using GitHub" [7].
- Corrected: price now states $20.00 rising to $22.00 from January 1, 2027 (new source [13], same as units 1 and 9). Developer environment redirect for Start with data and plans qualified: since November 15, 2026 new developer environments must be managed, so it works only if the admin allows it (new source [14]); next step 1 adjusted. Copilot chat for app users: added deprecation outside Dynamics 365 environments with Microsoft 365 Copilot as replacement [14], consistent with unit 1.
- Word count (H1 to end of conclusion): 4514.
- Open: [13] not reopened in this round (verified in unit 1 Round A).

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer names the current maker tools and what retired before the first H2. Keyword in H1, intro and several H2s. Meta lengths fine.
- Source [13] opened today (microsoft.com licensing news): $20 to $22 effective January 1, 2027 confirmed; marked (S). Grammar fix in the Copilot for app users paragraph.
- No overlap with unit 13 (prompt columns, form fill only named).
- Links: course page 2x, previous unit 11 and next unit 13 correct; FAQ 7 questions.
- Word count (H1 to end of conclusion): 4514.
- Open: none.
