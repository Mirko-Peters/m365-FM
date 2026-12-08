# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot in Power BI: Uses, Requirements and Limits (50 characters) |
| Meta description | What Copilot in Power BI does for report users and authors: summaries, questions, report pages, DAX and narratives, plus requirements and where it fails. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/` |
| Main keyword | Copilot in Power BI |
| Search intent | Practical and evaluative: "What can Copilot in Power BI do for me as a report user or author, what do I need to use it, and when can I not trust its answers?" Audience: Power BI report authors, analysts and business users of Power BI reports |
| Secondary keywords | Power BI Copilot requirements, Copilot in Power BI Desktop, Copilot create report page, Copilot narrative visual, Copilot DAX query view, Copilot summarize report, Power BI Copilot wrong answers, Power BI Copilot prompts, Power BI Q&A retirement |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,225 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Copilot in Power BI report authors what it can do limitations guide" and related phrasings. Page one is Microsoft Learn: "Overview of Copilot for Power BI", "Create and edit reports with Copilot", "Copilot for reports overview", "Copilot in apps" and several localized copies, plus university and vendor getting-started guides.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Overview of Copilot for Power BI" (November 2026) | all experiences by role, requirements, retirement notice | long reference, no judgment on which surface helps a report author with which task |
| Learn feature pages (summaries, questions, report pages, narrative, DAX query view) | exact steps and limits per feature | spread over many pages; limits such as row counts and filter support are easy to miss |
| University and vendor guides | screenshots, simple prompts | often outdated (pre-2026 screens, Q&A still recommended, no retirement dates) |

**Gaps this article fills:** Microsoft documents each Copilot surface in Power BI on its own page. Nobody puts them in one place from the report author's chair: what each surface does, the requirements in Desktop and in the service, the hard limits that cause wrong answers, a verification routine and a worked example. This article does, and it checks the claims in the unit's two videos against the current documentation. The platform view (tenant settings, capacity cost, other Fabric workloads) is covered in the Fabric course and only linked. Preparing the semantic model for Copilot is the next unit and only linked here.

---

# Copilot in Power BI: What It Does for Report Users and Authors

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Copilot in Power BI is a generative AI assistant built into Power BI Desktop and the Power BI service. Report users open the Copilot pane to summarize a report or ask questions about its data. Report authors use it to create report pages, add a narrative visual, write DAX queries and draft measure descriptions [1]. It needs a workspace on paid Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher); a Pro or PPU license alone is not enough [1]. Treat every answer as a draft: Copilot can sound certain and still be wrong.

> **Key takeaways**
> - Copilot in the report pane is generally available and is not affected by the January 2027 retirement of standalone and app-scoped Copilot [1][10].
> - Users with read access can summarize and ask questions. Creating report pages or narrative visuals needs edit access to the report or build access to the semantic model [1].
> - Summaries are grounded in the report's visuals, with footnotes to the visuals used. Visual-level filters are not supported yet [3].
> - Copilot cannot forecast or answer "why" questions, and it does not apply the filters and slicers on the current page when it answers questions [4].
> - An identical prompt on an unchanged model within 24 hours returns a cached answer. "Ask again" is not a check [1].
> - Q&A is being retired and Copilot is the replacement. Microsoft gives two dates: end of December 2026 and February 2027 [11][12].

> **About this unit:** This is unit 18 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Power BI data alerts](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-data-alerts/). The next unit shows how to [prepare your semantic model for Copilot](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-model-for-copilot/).

## Which Copilot are we talking about?

Power BI has several Copilot entry points, and two of them are going away. As of December 2026, Microsoft lists these experiences [1][10]:

| Experience | Who uses it | Status (December 2026) |
|---|---|---|
| Copilot pane in a report (Desktop and service) | Report users and authors | Generally available; not retiring [1] |
| Report authoring: create pages, narrative visual, DAX queries, measure descriptions | Report authors | Available; some parts preview [1] |
| Copilot in web modeling | Semantic model authors | Preview [1] |
| Standalone Copilot (full screen, across items) | Business users | Preview; retiring [1] |
| Copilot in workspace apps (app-scoped) | App audiences | Preview; retiring [1] |
| Microsoft Copilot in Power BI and Microsoft Fabric | Business users | Preview; successor to standalone Copilot [10] |

The successor appears as **Microsoft Copilot** in the left navigation of Power BI and Fabric. Its tenant setting, **Users can access Microsoft Copilot available in Power BI and Fabric**, switches to on by default on December 8, 2026, and the standalone Power BI Copilot setting switches to off by default on the same day [10]. Standalone and app Copilot retire on January 15, 2027, and re-enabling the old setting does not extend that date [10]. Microsoft's November 2026 what's new page only says "by the end of January 2027"; January 15 is the firmer date (see the [Copilot in Microsoft Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/) unit). For a report author, the important line is this one: "Copilot within reports isn't affected" [1].

This article focuses on [Copilot in Power BI](https://www.m365.fm/entity/copilot-in-power-bi/) in the report pane and the authoring features, because that is where report authors and their users work every day. The wider picture, with notebooks, Data Factory, warehouses, tenant settings and capacity cost, is in the Fabric unit linked above.

## What you need to use Copilot in Power BI

### In the Power BI service

- The report's workspace is on Power BI Premium (P1 or higher) or paid Fabric capacity (F2 or higher). "Trial capacities and free SKUs aren't supported" [1].
- The admin setting **Users can use Copilot and other features powered by Azure OpenAI** is on. Copilot is on by default, but an admin can turn it off [1].
- For summaries and questions: at least read access to the workspace, report or app [1].
- For narrative visuals and Copilot report pages: edit access to the workspace or report, or build access to the semantic model [1].
- For questions and report pages: Q&A must be enabled for the semantic model. It is on by default for most sources, but may need to be turned on for DirectQuery or Direct Lake [4][5].

### In Power BI Desktop

- In [Power BI Desktop](https://www.m365.fm/entity/power-bi-desktop/): Admin, Member or Contributor access to at least one workspace on F2 or higher, or P1 or higher, with Copilot enabled [2].
- You sign in, and on first use you pick a Copilot workspace. It does not have to be the workspace where you publish. You change it under **Options > Copilot (preview)** [2].
- Workspaces with Premium Per User are not supported as the Copilot workspace [2].
- Desktop versions from January 2025 and earlier do not have the report view Copilot pane [2].
- If neither the tenant setting nor a delegation to capacity admins enables Copilot, the button appears but stays disabled [2].

### For Pro users without capacity

"A Power BI Pro or Premium Per User (PPU) license alone isn't sufficient" [1]. The way around this is a **Fabric Copilot capacity**: an admin assigns users to one F2 or P1 (or larger) capacity that collects their Copilot usage, including Copilot in Power BI Desktop and in Pro or PPU workspaces [13]. The capacity must be in the tenant's home region, and it takes precedence over the workspace capacity [13].

### Cost in one paragraph

Copilot has no separate license in Power BI. It consumes capacity units by tokens: 100 CU seconds per 1,000 input tokens, 400 per 1,000 output tokens and 10 per 1,000 cached input tokens, as of December 2026. Microsoft's example request with 2,000 input and 500 output tokens costs 400 CU seconds [14]. Downstream work, such as DAX queries and subscriptions, is billed through the normal meters [1]. The capacity math for small SKUs is in the [Copilot in Microsoft Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/) unit, and licensing in the unit on [Power BI licensing with Premium and Fabric](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).

## Copilot for report users: summaries and questions

### Summarize a report

Select **Copilot** on the ribbon in Desktop or in the service (view or edit mode). Pick a suggested prompt such as "What is this report page about?" or "Prep a summary for my team", use the prompt guide (book icon), or type your own [3].

How summaries work, as of December 2026 [3]:

- They are grounded in the visuals the author built. By default Copilot covers the whole report, including visuals revealed by display-only bookmarks. Row-level and object-level security stay enforced.
- Copilot picks up to 20 relevant visuals per prompt.
- **Footnotes** show which visual each statement comes from. Hover to see the source; a click takes you to the page if it is elsewhere.
- Page and report filters are supported. **Visual-level filters are not yet supported.** Relative date filters, blank filters, numeric range filters and field parameters are not supported either.
- Visuals with 30,000 rows or more make Copilot fall back to the semantic model. Tables or matrices with more than 500 rows may give inaccurate summaries, and only visible rows of paginated tables are summarized.
- Text longer than 500 characters is truncated.

For a report author, these limits are design rules. A summary of a page that relies on a visual-level filter, a relative date slicer or a field parameter may describe data the user is not looking at.

### Ask questions about the data

In the service, the Copilot pane also answers data questions, in view and edit mode, for authors and viewers [4]. Microsoft says turning on **Fabric IQ** in the pane gives better answers; Fabric IQ works only in viewing mode [4]. Answers can include a chart (column, bar, line, area, pie, donut or scatter), the data table and the generated DAX query. You can expand the reasoning steps, and authors can select **Add to page** [4].

What it does not do, as of December 2026 [4]:

- It does not apply the filters or slicers currently set on the report page.
- It does not answer "why" questions that need deeper insight, such as "Why do our sales go down every July?"
- It does not forecast, detect anomalies or find key influencers.
- It is available in the service only; Desktop support is announced as "coming soon".
- English only for this feature; Microsoft says multilingual prompts are not officially supported in general [1][4].

Questions that have nothing to do with the semantic model are answered "from the large language model's general knowledge" [1]. That is a common source of fluent answers that are not about your data.

### Copilot in subscriptions

Standard email subscriptions can include a Copilot summary (preview). This and the other proactive options are covered in the previous unit on [Power BI data alerts](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-data-alerts/). One detail matters here: the summary runs on behalf of the subscription owner [9], so recipients see the owner's view of the data.

## Copilot for report authors

### Create and edit report pages

1. Open the report. In the service, select **Edit** first [5].
2. Select **Copilot** on the ribbon.
3. Choose **Suggest content for this report**, or describe the page you want, for example "Sales overview with revenue by region as a bar chart and a KPI for margin" [5].
4. Copilot builds the page. You can then ask it to add visuals, change visual types or fields, or delete visuals, with undo and redo for Copilot actions [5].

Limits, as of December 2026 [5]:

- No styling or formatting changes. Colors, fonts and layout polish remain your job.
- No custom visuals.
- No pages for real-time streaming models or models connected live to Analysis Services.
- No pages if implicit measures are disabled in the model.
- Changing complex visuals can lose detail or formatting.

### Narrative visual

The narrative visual writes a text summary of the whole report, some pages or selected visuals, and you adjust it with suggested or custom prompts [6]. Footnotes link each statement to a visual. Three behaviors to plan for [6]:

- It does not update on its own when users filter. There is a refresh button, and users must use it.
- It uses only the data shown in the selected visuals.
- You cannot edit the text directly; you change it with prompts.

Authoring it in the service requires paid capacity [6]. It works in secure embed and SharePoint scenarios; for "embed for your organization" it does not work in PowerPoint [6].

### Write DAX queries

In **DAX query view** (Desktop, or **Write DAX queries** on a semantic model in the service), Copilot writes a DAX query from a prompt, explains a selected query, or explains a DAX function. Open it with **Ctrl + I**, run the result with **F5**, then **Keep query** or **Discard** [7]. Sample prompts from Microsoft include "Write a DAX query to show profit by product" and "Explain what SUMMARIZECOLUMNS is for" [7].

Important limits [7]:

- Copilot sees model metadata (tables, columns, measures), not your data, apart from min and max sample values in import mode.
- It reads only the first 200 characters of descriptions.
- Large models get reduced metadata, with thresholds such as 500 tables, 1,000 columns per table or 5,000 measures in total.
- It may not know recently added DAX functions.
- All text in the query window is sent, not only the selection.

DAX query view is the best place to test a measure that Copilot suggested. Run it with a few filter combinations before you add it to the model. If filter context is still new to you, go back to [DAX for beginners](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/).

### Measure descriptions

In Model view, **Create with Copilot** under a measure's Description box drafts a description from the DAX [8]. It does not update when you change the measure [8]. How to turn these drafts into descriptions that help Copilot answer correctly is part of the next unit.

## What the videos get right, and what has changed

The first video, "Power BI Copilot: What It Can Do and Where It Fails", names three strengths: writing DAX from plain language, generating report pages, and answering questions with narrative summaries. That matches Microsoft's list [1]. Its core warning is also right: Copilot can be confidently wrong. In the video's example, a question about last month's total orders returned a number taken from a different page, not the February value. Copilot matches the words in your question to names in the report. If you ask for "total orders" and the visual is called "Order volume", it guesses.

Four statements need an update:

| Video says | Current state (December 2026) |
|---|---|
| Copilot gives you DAX to copy; it does not add measures itself | True for the report pane and DAX query view, where you keep or discard a query [7]. Copilot in web modeling (preview) can now edit the model, including DAX measures, tables, columns and relationships [1]. |
| The same question gives different answers in each session | Within a rolling 24-hour window, an identical prompt on an unchanged model returns a cached answer, and **clear chat** does not change that [1]. The same wrong answer can come back. |
| Copilot cannot forecast or explain why | Confirmed: forecasting, anomaly detection, key influencers and "why" questions are not supported [4]. |
| Copilot cannot change colors or layout | Confirmed: styling and formatting changes are not supported [5]. |

The video's advice to click through to the source visual still holds. Summaries carry footnotes [3], and data answers show the DAX query and the data used [4]. If Copilot cannot show where a number comes from, do not use it.

The second video, "Copilot vs Developer in Power BI: Modeling, DAX, Dashboards", runs a head-to-head on one sales dataset. Its verdict for a report author: let Copilot type, but keep the decisions about relationships, date logic and the story of the page for yourself. That fits the documentation: in DAX query view, Copilot sees names and structure, not your intent or your data [7]. The Fabric unit turns this into a task split for teams; here it is as a personal routine.

## A safe routine: draft, verify, harden

| Step | What you do | Why |
|---|---|---|
| 1. Draft | Let Copilot propose the page, query or measure | Speed: this is where Copilot wins in the video comparison |
| 2. Trace | Follow footnotes, expand reasoning steps, read the DAX [3][4] | Find the source of every number |
| 3. Reconcile | Compare one or two numbers with a trusted visual or a known total | Catches wrong pages, wrong filters, wrong dates |
| 4. Stress | Test with other filters, an empty period and a single member | Time intelligence and filter context break here |
| 5. Harden | Rename, format, add the description, set the visual style yourself | Copilot does not style [5]; names drive future answers |
| 6. Document | Note in the report which parts were Copilot drafts | Reviewers know where to look |

A practical rule for numbers: if a value will go into an email, a meeting or a board pack, step 3 is mandatory.

## Prompts that work for report authors

Copilot matches vocabulary, so precision beats politeness. Use the exact names from your report and model, name the visual type and the fields, and refine in follow-up prompts.

| Weak prompt | Better prompt |
|---|---|
| "Show me sales" | "Create a clustered column chart of Net Revenue by Month for 2026 with data labels" |
| "How many orders last month?" | "What was Order Volume for March 2026?" |
| "Make a dashboard" | "Create a page with KPI cards for Net Revenue and Gross Margin %, a bar chart of Net Revenue by Region and a slicer for Year" |
| "Why did returns go up?" | "Show Return Rate % by Product Category for the last 6 months as a line chart" (then investigate the cause yourself) |
| "Write a YTD measure" | "Write a DAX query that returns Net Revenue and Net Revenue YTD by Month using the Date table" |

Prompts can be up to 10,000 characters [1]. Long prompts are rarely better. One clear task per prompt, then a follow-up, works best. Prompt in English: multilingual use is not officially supported [1].

## Worked example: a sales overview page in 30 minutes

A report author at a wholesale company has a star-schema sales model in Power BI Desktop. The workspace is on an F8 capacity with Copilot enabled. The sales director wants an overview page before Friday.

**1. Set up.** The author signs in, selects the F8 workspace as the Copilot workspace on first use and makes sure Q&A is enabled for the model [2][5].

**2. Draft the page.** Prompt: "Create a sales overview page with KPI cards for Net Revenue and Gross Margin %, Net Revenue by Month as a line chart for 2026, and Net Revenue by Region as a bar chart." Copilot builds four visuals [5].

**3. Fix the first problem.** The margin card shows 41 percent. The finance report says 23 percent. In DAX query view, the author asks Copilot to "write a DAX query that returns Gross Margin % by Month" and reads the query [7]. The page used an implicit average of a margin column in the fact table instead of the explicit `Gross Margin %` measure. She replaces the field on the card.

**4. Add time intelligence.** Prompt: "Write a DAX query that returns Net Revenue and Net Revenue PY by Month." The draft uses `SAMEPERIODLASTYEAR` on the order date column in the fact table, not on the marked Date table. She rewrites it against `'Date'[Date]`, tests January and a month without sales, and creates the measure herself. A description is drafted with **Create with Copilot** and edited [8].

**5. Add a narrative.** She adds a narrative visual for the page and tells the director to use the refresh button after filtering [6].

**6. Style and test.** She applies the report theme, fixes the visual order and checks the page as a viewer in the service with the Copilot pane: "Prep a summary for my team". The footnotes point to the right visuals [3].

**Result:** about 30 minutes instead of two hours, with two Copilot errors caught in steps 3 and 4. Both were modeling issues: an implicit measure and a time intelligence function on the wrong date column. The next unit shows how to make such errors less likely. The example is illustrative.

## Q&A is going away

Copilot in Power BI uses the same engine as Q&A to build queries, which is why Q&A must be enabled on the model [4]. The Q&A experiences themselves are being retired, and Microsoft recommends Copilot instead [11]. The dates differ between Microsoft sources:

- The Q&A article for business users says Q&A experiences go away in **February 2027** [11].
- Message center post MC1218421 says Q&A experiences and Q&A setup are fully retired by the **end of December 2026**, existing Q&A visuals stop working and are removed, and the setup tools (synonyms, linguistic relationships, teach Q&A) are retired too [12].

If the December date holds, existing Q&A visuals stop working within weeks of this update. For report authors this means: find reports with Q&A visuals now, replace them with the Copilot pane or ordinary visuals, and plan to move Q&A setup work into the [Prep data for AI](https://www.m365.fm/entity/prep-data-for-ai/) features covered in the next unit [12]. Do not switch off the Q&A setting on the semantic model when you remove the visuals: Copilot questions and report pages still need it, as of December 2026 [4][5].

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Testing Copilot on a trial capacity | Not supported [1] | Use a paid F2+ or P1+ workspace, or a Fabric Copilot capacity [13] |
| Selecting a PPU workspace in Desktop | Not supported for Copilot [2] | Pick an F or P capacity workspace |
| Trusting a summary of a page with visual-level filters | Not yet supported [3] | Move key filters to page or report level |
| Expecting questions to respect current slicers | They do not [4] | Put the filter in the prompt |
| Asking the same question again to verify | Cached for 24 hours [1] | Reconcile with a known number |
| Letting Copilot choose implicit measures | Wrong aggregation | Build explicit measures; name them clearly |
| Asking Copilot for forecasts or causes | Not supported [4] | Use forecasting features or your own analysis |
| Leaving Q&A visuals in reports | Retirement [11][12] | Replace them now |

## Limits and licensing (as of December 2026)

- Capacity: paid F2 or higher, or P1 or higher. Trial and free SKUs are not supported. Pro or PPU alone is not enough [1].
- Desktop: Admin, Member or Contributor on a Copilot-enabled capacity workspace; PPU workspaces not supported; Desktop newer than January 2025 [2].
- Summaries: up to 20 visuals per prompt; visual-level filters, relative date filters and field parameters not supported; under 30,000 rows per visual [3].
- Questions: service only, English only, no forecasts or "why" questions, current page filters not applied [4].
- Report pages: no styling, no custom visuals, no streaming or live Analysis Services models [5].
- DAX query view: metadata only, 200 characters of descriptions read, reduced metadata on large models [7].
- Prompts up to 10,000 characters; 24-hour cache for identical prompts; up to 24 hours before Copilot recognizes new or scaled capacity [1].
- Standalone and app Copilot retire on January 15, 2027; the report pane stays [1][10].
- Not available in sovereign clouds [1].

## FAQ

### What do I need to use Copilot in Power BI?

A workspace on paid Fabric capacity (F2 or higher) or Power BI Premium (P1 or higher), Copilot enabled by your admin, and the right access: read for summaries and questions, edit or build for report pages and narrative visuals [1].

### Does Copilot in Power BI work with a Pro license?

Not with Pro alone [1]. Pro users can use Copilot if the report is in a capacity workspace, or if an admin assigns them to a Fabric Copilot capacity, which also covers Pro and PPU workspaces and Power BI Desktop [13].

### Why is the Copilot button greyed out in Power BI Desktop?

Usually Copilot is not enabled at tenant level or through capacity delegation, you have not selected a Copilot workspace, or you have no Admin, Member or Contributor role on a Copilot-enabled F or P capacity workspace [2].

### Can Copilot in Power BI create measures?

In the report pane and DAX query view, it drafts DAX that you review and keep. Copilot in web modeling (preview) can edit the model directly, including DAX measures [1][7]. Always test a measure before you rely on it.

### Why does Copilot in Power BI give wrong answers?

Common causes: the question uses different words than the report, the page relies on filters Copilot does not apply, the model has implicit or unclear measures, or the question is outside the model and is answered from general knowledge [1][3][4].

### Is Copilot in Power BI being retired?

No. The standalone Copilot and Copilot in workspace apps retire in January 2027. Copilot within reports is not affected [1][10].

### What replaces Q&A in Power BI?

Microsoft recommends Copilot for Power BI and, for Q&A setup, the Prep data for AI features [11][12].

## Conclusion and next steps

Copilot in Power BI is useful for report users who need a quick summary and for report authors who want a first draft of a page, a query or a description. It is weak where a report author's judgment matters: which measure, which date column, which filter, which story. It is grounded in your visuals and your model, so it fails in the places where they are unclear, and it does not tell you when it is guessing.

Next steps:

1. Check that your workspace meets the requirements and open the Copilot pane on one of your own reports. Ask for a summary and follow every footnote.
2. Build one page with Copilot and run the draft, verify, harden routine on it.
3. List your reports with Q&A visuals and plan their replacement.
4. Continue with the next unit, [semantic model preparation for Copilot](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-model-for-copilot/), where you fix the causes of most wrong answers.

Go back to the previous unit on [Power BI data alerts](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-data-alerts/), or see all units on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Microsoft Fabric and Power BI.

# Sources

1. Overview of Copilot for Power BI (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction (S)
2. Use Copilot in Power BI Desktop (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-power-bi-desktop (S)
3. Summarize a report with the Copilot pane (last updated September 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-pane-summarize-content (S)
4. Answer questions about your data with Copilot (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-ask-data-question (S)
5. Create and edit reports with Copilot (last updated July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-create-reports (S)
6. Create a narrative visual with Copilot (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-create-narrative (S)
7. Use Copilot to write and explain DAX queries (last updated December 10, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/dax/dax-copilot (S)
8. Use Copilot to create measure descriptions (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measure-copilot-descriptions (S)
9. Copilot summaries in email subscriptions (preview) (last updated July 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-summaries-in-subscriptions (S)
10. Microsoft Copilot in Power BI and Microsoft Fabric (preview) (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/iq/connectors/copilot-power-bi-fabric (S)
11. Q&A for Power BI business users (last updated July 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/consumer/end-user-q-and-a (S)
12. MC1218421: Retirement of Power BI Q&A (published January 16, 2026). Microsoft 365 Message Center, mirrored at mc.merill.net. https://mc.merill.net/message/MC1218421 (S)
13. Fabric Copilot capacity (ms.date October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/fabric-copilot-capacity (S)
14. Consumption rates and billing for Copilot in Fabric (ms.date May 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-consumption (S)

Competitor pages seen in search results for the competitive analysis (not cited separately): Learn "Copilot for reports overview", Learn "Copilot in apps", a university getting-started guide for Power BI Copilot, localized copies of the Learn overview.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 18 "Copilot in Power BI". Videos: N_dkwN_s9PQ "Power BI Copilot: What It Can Do and Where It Fails" (11:08; English summary and German transcript read in full), ktDZ_8iLMcE "Copilot vs Developer in Power BI: Modeling, DAX, Dashboards" (20:36; English summary and chapters).
- Corrected or qualified in text: "Copilot doesn't add measures" (web modeling preview can edit the model [1]); "answers vary between sessions" (24-hour cache [1]). Confirmed: no forecasts or "why" questions [4], no formatting changes [5], source links (footnotes [3], reasoning and DAX [4]). The transcript's example numbers are inconsistent (1,441 vs about 2,000 vs 14,041), so the text describes the example without figures.
- Overlap: Fabric unit `copilot-in-microsoft-fabric` covers other workloads, the four tenant settings, capacity math and a pilot plan. Facts kept identical: F2/P1, trial not supported, Pro/PPU not sufficient, 24-hour cache, 10,000-character prompts, token rates 100/400/10 CU seconds and the 400 CU seconds example, December 8, 2026 setting change, Fabric Copilot capacity rules. Retirement: the Fabric unit says end of January 2027 (what's new page); [10] names January 15, 2027. Both in text. Linked twice, not repeated.
- Unit 19 boundary: Prep data for AI, synonyms, verified answers and descriptions as AI grounding are only linked.
- Q&A retirement conflict: [11] February 2027 vs [12] end of December 2026. Both stated.
- Sources [13] and [14] read as fabric-docs source files (ms.date). [12] is a third-party mirror of the Microsoft 365 Message Center.
- Worked example is illustrative.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the summaries of both videos, the German transcript of N_dkwN_s9PQ and 14 sources opened today.
- Read first: `copilot-in-microsoft-fabric` (Fabric course unit 18) for overlap and identical facts.
- Internal links: course page (3x), units 17 (previous), 19 (next), 8 and 14 of this course; Fabric unit copilot-in-microsoft-fabric (2x); entity mirko-peters.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,221.
- Parser check passed (`site_pillars.parse_file`).

### Round A: fact check 2026-12-08

- Re-opened [1] to [6], [7], [8], [10], [11], [12]. Confirmed: F2/P1, trial not supported, Pro/PPU not sufficient, 10,000-character prompts, 24-hour cache, sovereign clouds, web modeling preview [1]; Desktop requirements, PPU, January 2025 versions, disabled button [2]; summary limits [3]; question limits, service only, English only, Q&A requirement [4]; report page limits and Q&A switch [5]; narrative behavior [6]; DAX query view limits (200 characters, metadata thresholds) [7].
- Retirement date: [10] confirms January 15, 2027 for standalone and App Copilot ("fully retired"; re-enabling does not extend it). Text now calls January 15 the firmer date; the Fabric article `copilot-in-microsoft-fabric` was updated with the same date.
- Q&A dates unchanged: [11] February 2027, [12] end of December 2026 (mirror unchanged since January 16, 2026).
- Fabric IQ: [4] does not "recommend" it; wording changed to "says it gives better answers".
- Word count: 4,222. Parser check passed.

### Round B: critic/SEO/expert 2026-12-08

- Rewrote the paragraph on the video "Copilot vs Developer" so it no longer repeats the Fabric article `copilot-in-microsoft-fabric` word for word.
- Measure descriptions shortened to two sentences; the full how-to is in unit 19 (avoids overlap between units 18 and 19).
- Q&A section: added that the end-of-December date is weeks away, and that the Q&A setting on the model must stay on because Copilot questions and report pages still need it [4][5].
- Checked: retirement January 15, 2027 kept; meta lengths; FAQ 7; prev (17) and next (19) links correct; course page twice.
- Word count (`wc -w`, H1 to end of conclusion): 4,225. Parser check passed. No em dashes, exam codes, certification names or YouTube links.
