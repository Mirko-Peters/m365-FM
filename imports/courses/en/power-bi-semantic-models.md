# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Semantic Model: Connect, Reuse and Extend (50 characters) |
| Meta description | How report authors publish, connect to and extend a shared Power BI semantic model: live connection, thin reports, report measures and composite models. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/` |
| Main keyword | Power BI semantic model |
| Search intent | How-to for report authors: "How do I build my reports on a shared Power BI semantic model instead of my own copy, and what can I still change?" Audience: report authors in Power BI Desktop and the Power BI service who move from one-file reports to shared models |
| Secondary keywords | connect to Power BI semantic model, live connection Power BI, thin report Power BI, report-level measures, Make changes to this model, DirectQuery for Power BI semantic models, composite model on a semantic model, Build permission, Analyze in Excel, semantic model impact analysis |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,595 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI semantic model live connection thin report composite model" and related phrasings. Page one is Microsoft Learn ("Use composite models in Power BI Desktop", "Connect to semantic models in the Power BI service from Power BI Desktop", "Compare live connection and DirectQuery", "Semantic models in the Power BI service"), followed by several Fabric Community threads about DirectQuery to semantic models and blog posts that repeat the definition.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Use composite models in Power BI Desktop" (December 1, 2025) | complete rules for DirectQuery to semantic models, tenant settings, permissions, chaining | very long, written for modelers, no guidance on when a report author should use it |
| Microsoft Learn "Connect to semantic models in the Power BI service from Power BI Desktop" (December 3, 2024) | official live connection steps | no republish risks, no decision between live connection and composite model |
| Microsoft Learn "Compare live connection and DirectQuery" (November 19, 2025) | clear definitions | no steps, no limits |
| Fabric Community threads | real errors from real users | scattered, often outdated tenant setting names |

**Gaps this article fills:** No page walks a report author through the full path: decide between an own model, a live connection and a composite model, connect, add report measures, extend safely with "Make changes to this model", republish without breaking other reports, and check impact before a change. This article does that from the report author's seat. What a semantic model is in Fabric, who certifies it and its refresh and size limits are covered in the sister course article [What is a semantic model](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/) and are only linked here.

---

# Power BI Semantic Model for Report Authors: Connect, Reuse and Extend Shared Models

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Power BI semantic model is the data layer under your report: tables, relationships, measures and security. Microsoft calls it "a source of data that's ready for reporting and visualization" [4]. As a report author you can build your own model in the same file, connect live to a shared model that someone else owns, or add a local model on top of a shared one with **Make changes to this model** [1][2]. For most business reports the live connection to a shared, endorsed model is the right default, because everyone then gets the same numbers [6].

> **Key takeaways**
> - Every Power BI Desktop file you publish creates a semantic model and a report in the service. Republishing replaces that model [7].
> - A live connection reuses an existing model. You can add report measures and visual calculations, but you can't change the model itself [1].
> - To connect you need Build permission on the model. Contributors and higher in the model's workspace have it automatically [1][5].
> - **Make changes to this model** turns a live connection into a DirectQuery connection with a local model. That is a composite model, with its own permissions, licensing and security rules [2].
> - A chain of models can be at most three long. Row-level security from the source model does not protect the local tables you add [2].
> - Before you change a model that others use, run impact analysis and notify the affected workspace contacts [10].

> **About this unit:** This is unit 5 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered the [on-premises data gateway](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-gateway/), which keeps Import models refreshed. This unit is about the model those refreshes feed and how you, as a report author, build on it. The next unit shows how to shape that model as a [star schema](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/).

## The semantic model in a report author's day

The two videos in this unit, "Power BI Semantic Models Simply Explained" and "What is a Semantic Model? Power BI & Fabric Explained", introduce the idea of one shared model behind many reports. This article turns that idea into the clicks and decisions a report author faces. If you see the word "dataset" in a video, an old blog post or an API, read it as semantic model. It is the same thing under its old name.

A [semantic model](https://www.m365.fm/entity/semantic-model/) is not a separate product you install. You already build one every time you load data in [Power BI Desktop](https://www.m365.fm/entity/power-bi-desktop/). Microsoft says a semantic model in the Power BI service "refers to a model from a development perspective" [4]. When you publish the file, two items appear in the workspace. Microsoft puts it like this: "You'll see a new semantic model with the same name and any reports in your Workspace navigator" [7].

Because every published file carries its own model, one revenue figure easily becomes three: every author publishes another model with slightly different measures, each refreshing on its own schedule against the same source.

The fix is not a new tool. It is a habit: separate the model from the report, and let many reports use one model. Microsoft's guidance for this pattern says "The key aspect of making managed self-service BI work is to minimize the number of semantic models" and that the goal is "a single version of the truth" [6]. It also notes that "Usually, there are many more report creators than semantic model creators" [6].

### What lives in the model and what lives in the report

| In the semantic model | In the report |
|---|---|
| Tables, columns, data types | Pages, visuals, layout |
| Relationships between tables | Slicers, filters on visuals and pages |
| Measures that define business numbers | Report measures for one-off needs [6] |
| Row-level security roles | Themes, images, custom visuals [6] |
| Storage mode and refresh settings | Bookmarks and drill-through pages |

The rule of thumb: if a number should mean the same thing in every report, it belongs in the model. If it only exists to make one visual work, it can live in the report.

## Three ways a report gets its data

When you start a new report in Power BI Desktop, you choose, often without noticing, one of three patterns. Knowing which one you are in tells you what you can change.

| Pattern | How you start | What you can change | Typical use |
|---|---|---|---|
| Own model (Import or DirectQuery) | Get data from a database, file or service | Everything: queries, tables, relationships, measures, security | You own the data and nobody else needs it yet |
| Live connection to a shared model | **Get data > Power BI semantic models**, then **Connect** [1] | Report measures and visual calculations; not the model [1] | Reports on an existing, governed model |
| Composite model on a shared model | Live connection, then **Make changes to this model > Add a local model** [2] | Local tables, columns and measures next to the remote model; not the remote tables' relationships or data types [2] | You need one extra table or grouping the shared model doesn't have |

Microsoft defines the live connection as "a method that lets you build a report in Power BI Desktop without having to build a semantic model for it" [3]. It can also point to Azure Analysis Services or SQL Server Analysis Services [3].

[DirectQuery](https://www.m365.fm/entity/directquery/) is a different idea that people mix up with live connection. In DirectQuery, the model itself does not store data and "generates another set of queries that are run on your data source" for each report query [3]. A composite model on a Power BI semantic model uses DirectQuery to talk to that model. That is why the button converts your live connection into a DirectQuery connection [2]. Storage modes in depth, including Direct Lake, are the topic of [unit 13](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/).

## Split the model from the report

The pattern Microsoft describes for shared models is simple. Model creators "publish their Power BI Desktop file (.pbix) or Power BI project file (.pbip) that contains only a model to the Power BI service" [6]. Report creators then build their own reports with a live connection to that model [6]. The report file that results is often called a thin report: it contains pages and visuals, but no data of its own.

### How to split an existing report file

Our recommended order:

1. **Save a copy of the file twice.** Name one `Sales Model.pbix` and one `Sales Report.pbix`.
2. **Clean up the model file.** Open `Sales Model.pbix`. Delete all report pages except one empty page. Check that every measure the report uses exists in the model, not as a report measure.
3. **Publish the model file** to a workspace meant for shared models. Microsoft sees "several advantages to publishing reports to a workspace different from where the semantic model is stored" [6].
4. **Set up refresh** for the new model in the service. If it uses an on-premises source, map it to the gateway as shown in [unit 4](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-gateway/).
5. **Point the report file at the shared model.** Open `Sales Report.pbix`, delete all its queries so the file holds no tables, and connect live to the published model (next section). Visuals that reference tables and fields with the same names work again.
6. **Publish the thin report** to the report workspace and retire the old combined report once users have moved. If you renamed fields during cleanup, fix those visuals by hand.

A health signal from Microsoft: "A high report-to-semantic model ratio indicates good reuse of semantic models" [6].

## Connect Power BI Desktop to a shared semantic model

Microsoft's steps, as of December 2026 [1]:

1. In Power BI Desktop, on the **Home** tab, select **Get data > Power BI semantic models**. Or open **Get data**, select **Power BI semantic models** under **All** and select **Connect**.
2. The OneLake catalog opens. It "shows the workspaces you're a member of, and all the shared semantic models you have Build permission for in any workspace" [1].
3. Pick the model. Prefer a model with an endorsement badge.
4. Select **Connect**. Power BI Desktop "loads the semantic model fields and their values in real time" [1].

The status bar now shows the live connection, and "left navigation and modeling are disabled" in a live connection [1].

### What you need: Build permission

"Only users with Build permission for a semantic model can connect to a published semantic model by using the Power BI service live connection" [1]. You get Build in one of four ways [5]:

1. A Contributor, Member or Admin role in the model's workspace. "Users that have at least a Contributor role in a workspace have Build permission on the semantic models in that workspace" [5].
2. The model owner grants it on the model's **Manage permissions** page.
3. An app publisher includes Build for app users.
4. Someone with Reshare and Build shares a report with you and passes Build on.

If you don't have it, you see a dialog to request access. It sends an email to the model owner [5]. Ask for Build on the model, not for Contributor on the model's workspace. Contributor lets you change other items in that workspace too.

### What you can build in a live connection

The rule: "In live connection mode, you can't modify the data model itself (for example, you can't add new columns or tables)" [1]. What you can add:

- **Report measures.** These are DAX measures stored in the report file, not in the model. Microsoft lists "report-level measures" among the things report creators add next to themes, images and custom visuals [6].
- **Visual calculations.** Calculations defined on a single visual [1].

If you need a new column, a new table or a grouping that changes the model, you need a local model. That is the composite path described below.

### Report measures: a short leash

Report measures are useful, but they are also how the "three versions of revenue" problem comes back through the side door. Our rules:

| Use a report measure when | Ask the model owner instead when |
|---|---|
| It formats or labels something for one visual, such as a dynamic title | It defines a business number that others will quote |
| It is a temporary test of a new calculation | It will be used in more than one report |
| It combines existing model measures in a ratio only this report needs | It needs a column or table the model doesn't have |

When a report measure proves useful, send its DAX to the model owner and remove it from the report once the model has it. The difference between measures and calculated columns is the topic of [unit 9](https://www.m365.fm/learn/course/power-bi-reporting-professional/calculated-columns-vs-measures/).

### Hidden is not secret

One detail surprises many authors: "Hidden columns become visible to users with Build permission when they create live connections to the semantic model in Power BI Desktop" [1]. Hiding a column is a usability feature, not security. If a column must not be seen, the model needs row-level or object-level security, or the column must not be in the model at all. Row-level security, which a live connection enforces [1], is covered in [unit 15](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/).

## Start from the service: details page, Explore and Excel

You don't always need Desktop. Open the semantic model details page in the [Power BI service](https://www.m365.fm/entity/power-bi-service/) from the OneLake catalog or with **View details** in a workspace [8]. The **Overview** tab shows owner, refresh status and endorsement. "A red warning icon appears if the last update was unsuccessful" [8], which is the first thing to check before you build on a model.

From there you can, as of December 2026 [8]:

- **Create a blank report**, which opens "the report editing canvas to a new report built on the semantic model".
- **Explore this data**, "a lightweight tool for quick, ad-hoc data analysis".
- **Analyze in Excel**, which "creates an Excel workbook containing the entire semantic model, allowing you to analyze it using PivotTables, Pivot Charts, and other Excel features".
- **Share** the model with a user or group "without giving access to the workspace and the rest of its items".

All of these need at least Build [8]. A model that is discoverable but not shared with you shows only metadata; "you can't see the owner details, view underlying data, or build content on top of the semantic model" until you request access [8].

### Excel on the same model

Business users who never open Desktop can use the same model in [Excel](https://www.m365.fm/entity/excel/) PivotTables. The requirements, as of December 2026 [9]:

- The tenant setting **Users can work with Power BI semantic models in Excel using a live connection** must be on.
- The user needs Build on the model or at least Contributor in its workspace.
- A Fabric (free), Pro or PPU license. Free users "can only work with datasets in My workspace or a Premium capacity or Fabric F64 or greater capacity" [9].
- Works in Excel desktop and Excel for the web [9].

The workbook keeps "a Power BI connection string that links your Excel workbook to the Power BI semantic model" [9]. Logic in the model reaches Excel users too; logic in report files does not.

## Extend a shared model with Make changes to this model

Sometimes the shared model is almost right, but you need a target table or a custom grouping it lacks. Instead of copying the whole model, extend it locally.

### How it works

The steps [2]:

1. Connect live to the shared model as above.
2. Select **Make changes to this model** in the status bar, or on the ribbon (**Modeling** tab in Report view, **Home** tab in Model view).
3. Confirm with **Add a local model**.

"Selecting Make changes to this model from the ribbon or footer converts the live connection to a DirectQuery connection" [2]. You can then add tables from Excel, SharePoint or a database, create relationships between your local tables and the remote ones, and add calculated columns and measures.

When you publish, "when you publish a report with a local model to the Power BI service, a semantic model for that local model is published as well" [2]. You now own a model, with its refresh, permissions and users.

### Before you press the button: requirements

The tenant needs these switches on [2]:

| Tenant setting | Why it matters |
|---|---|
| Allow XMLA Endpoints and Analyze in Excel with on-premises semantic models | Without it "you can't make a DirectQuery connection to a Power BI semantic model" |
| Users can work with Power BI semantic models in Excel using a live connection | Without it the **Make changes to this model** button isn't available |
| Allow DirectQuery connection to Power BI semantic models | On by default; if an admin turns it off, new composite models on semantic models can't be published |

For Premium capacities and Premium Per User, the XMLA endpoint should be set to Read Only or Read/Write [2].

### Permissions and licenses for viewers

The author of the composite model needs Build on every source model [2]. Viewers need more than most authors expect: they "generally need Read permissions on the composite model itself and the semantic models used as sources" [2]. If you share the report with a group that has no access to the source model, they see errors, not data.

Licensing follows the chain, as of December 2026 [2]:

- Any model in the chain in a Premium Per User workspace: viewers need PPU.
- Any model in the chain in a Pro workspace: viewers need Pro.
- All models in the chain on Premium capacity or Fabric F64 or larger: viewers can use a Free license.

How licenses and capacities fit together is the topic of [unit 14](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).

### Limits that matter to report authors

From Microsoft's list, as of December 2026 [2]:

- **Chain length.** "The maximum length of a chain of models is three."
- **Remote structure is fixed.** "You can't edit, delete, or create new relationships in the same Power BI semantic model." You also "can't change data types of columns that are loaded from a Power BI semantic model."
- **Row-level security does not travel.** "RLS defined in the report doesn't apply to remote sources, and RLS set on remote sources don't apply to other data sources." You can't define RLS on remote tables.
- **Calculation groups.** "Calculation groups on remote sources aren't supported, with undefined query results." If the shared model uses calculation groups, test your numbers carefully. [Unit 11](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/) explains calculation groups.

### The security warning you should read

Desktop warns when a file combines sources, because "Data might be pushed from one data source to another data source" [2]. Also, if you add one table from model A to your composite model C, "a user viewing a report built on Model C could query any table in Model A that isn't protected by row-level security (RLS)" [2]. Composite models are not a way to share part of a model with people who should not see the rest.

### When to extend and when to ask

| Situation | Better choice |
|---|---|
| You need a budget or target table that only your team maintains | Composite model is fine; document it |
| You need a product grouping that three departments use | Ask the model owner to add it to the shared model |
| You need a different definition of an existing measure | Talk to the owner; don't create a competing number |
| You need data the viewers of the shared model must not see | Separate model with its own security, not a composite |
| The shared model is slow and you want to "fix" it locally | Ask for a model fix; a composite adds a hop, it does not remove one |

Microsoft also gives a performance hint for relationships across source groups: join columns "should have low cardinality, ideally 50,000 or less" [2]. A local table of 30 regional targets is a good fit. A local customer table with two million rows is not.

## Republish and change without breaking other reports

Once others build on a model, publishing is a change to a shared system [7]:

- "When you republish your Power BI Desktop file, the semantic model in your Power BI site is replaced with the updated semantic model from the Power BI Desktop file."
- "If you rename or delete a column or measure, any visualizations you already have in Power BI with that field could be broken." That includes visuals in other people's thin reports.
- "When you republish a semantic model published from Power BI Desktop and have a refresh schedule defined, a semantic model refresh is started as soon as you republish."
- "If you first publish a report using Import mode, you can't overwrite the report and the semantic model with a DirectQuery or Live Connect based report."

The last point catches authors who try to turn a combined report into a thin report by republishing the same file name. Publish the thin report under a new name, move users and then delete the old report.

### Check impact first

Before you rename, delete or redefine anything in a model that others use, run impact analysis from the item's card in lineage view or the **Lineage** option on its details page [10]. It "shows you the workspaces and Fabric items that might be affected by your change", either direct children only or all downstream items [10]. You need write permission on the item [10].

Then use **Notify contacts**: "an email is sent to the contact lists of all the impacted workspaces" with your name on it [10]. A report owner warned in advance fixes visuals in minutes; one surprised by a broken report stops trusting the model.

A deeper change process, with Power BI projects in Git, is the subject of [unit 16](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/).

If a report outside the model's workspace uses it, you can't delete the model at all; you get an error [5]. Once deleted, reports based on it "will no longer work properly or display visuals" [1].

## Worked example: a campaign report on the certified sales model

*Illustrative example.* Lena is a marketing analyst. Her company has a certified "Sales" semantic model in the workspace "Sales Data", owned by the BI team. Lena needs to compare revenue with campaign targets that marketing keeps in an Excel file.

**Step 1: Get access.** She finds "Sales" in the OneLake catalog as discoverable and requests access. The owner grants Build to the security group "Marketing Analysts" on **Manage permissions** [5][8].

**Step 2: Live connection first.** She connects live, builds three pages and adds two report measures: a dynamic title and "Revenue per Order", a ratio of two model measures used only on one card [1][6].

**Step 3: Targets need a local model.** No other department needs the targets, so she does not ask for a central change. She selects **Make changes to this model > Add a local model** [2], imports the Excel table with 48 rows (12 months by 4 channels) and relates it to the remote Date and Channel tables. The join columns have tiny cardinality, well below Microsoft's 50,000 guideline [2].

**Step 4: Check viewers.** Both workspaces sit on an F64 capacity. Viewers need Read on her new composite model and on "Sales" [2]. The BI team adds the marketing team's group to the model with Read only.

**Step 5: Publish and document.** She publishes. A new semantic model "Campaign Report" appears next to the report [2]. She sets refresh for the Excel source and documents "Sales" as the source model.

**Result.** The campaign report uses the same Net Revenue as the board report. Marketing owns only the targets. When the BI team later plans to rename a column, impact analysis on "Sales" lists Lena's composite model and she is notified first [10].

## Report author checklist for shared models

- [ ] I checked the OneLake catalog for an endorsed model before building my own.
- [ ] I asked for Build on the model, not Contributor on its workspace [5].
- [ ] My business numbers come from model measures; report measures only format or combine.
- [ ] If I added a local model, I know who owns it, how it refreshes and who must have Read on the source [2].
- [ ] Before a change to a model others use, I ran impact analysis and notified contacts [10].
- [ ] I never republish a thin report over a file name that was published in Import mode [7].

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Copying the model into every report file | Several revenue numbers, many refreshes, slow publishes | One shared model, thin reports [6] |
| Defining business measures as report measures | Numbers drift between reports again | Move the measure into the model |
| Asking for Contributor to get Build | You can change other items in the workspace | Ask for Build on the model [5] |
| Hiding a sensitive column | Build users see it in Desktop anyway [1] | Remove it or secure it in the model |
| Composite model for a column three teams need | Three local copies of one idea | Ask the owner to add it centrally |
| Sharing a composite report without access to the source | Viewers see errors | Grant Read on composite and source models [2] |
| Renaming a measure without warning | Other people's visuals break [7] | Impact analysis and **Notify contacts** first [10] |

Refresh limits, size limits and endorsement levels are covered in the sister course unit [What is a semantic model](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/), with the same numbers we use across m365.fm.

## FAQ

### How do I connect to a Power BI semantic model in Power BI Desktop?

On the **Home** tab, select **Get data > Power BI semantic models**, pick the model in the OneLake catalog and select **Connect** [1]. You need Build permission. You can then build visuals and report measures, but not change the model [1].

### What is the difference between a live connection and DirectQuery in Power BI?

A live connection lets you build a report without creating a model; the report uses an existing semantic model [3]. DirectQuery is a storage mode of a model: the model sends queries to the source for every visual [3]. When you select **Make changes to this model**, your live connection becomes a DirectQuery connection to the shared model, with a local model on top [2].

### Can I add a calculated column to a live connected semantic model?

Not in a pure live connection; "you can't add new columns or tables" there [1]. Select **Make changes to this model** and **Add a local model** to add columns and tables locally [2]. If many reports need it, ask the model owner instead.

### Why is "Make changes to this model" grayed out?

Usually a tenant setting is off. The button needs **Users can work with Power BI semantic models in Excel using a live connection**, and DirectQuery to the model needs **Allow XMLA Endpoints and Analyze in Excel with on-premises semantic models** and **Allow DirectQuery connection to Power BI semantic models** [2].

### What permission do I need to build a report on someone else's semantic model?

Build permission on that model. You get it through Contributor or higher in its workspace, from the owner on **Manage permissions**, through an app or through sharing with Build [5]. Without it you can request access from the owner [5].

### What happens to other reports when I republish a semantic model?

The model in the service is replaced. Visuals in any report that use a renamed or deleted column or measure can break, and a refresh starts if a schedule exists [7]. Run impact analysis and notify contacts first [10].

## Conclusion and next steps

The semantic model is where your organization agrees on its numbers. Connect live to the endorsed model, keep report measures for presentation, and extend with a local model only for data that is truly yours. Treat every change to a shared model like a change to a live system: check impact, tell people, then publish.

Your next steps:

1. Open the OneLake catalog and find the endorsed models for your area. Note which ones you have Build on.
2. Pick one report that carries its own copy of a shared model and split it into a thin report on that model.
3. List your report measures. Send the ones that define business numbers to the model owner.
4. Continue with the next unit, [star schema](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-star-schema/), to learn how a good model is shaped, and then [relationships](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-relationships/) in unit 7.

All units are listed on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Microsoft Fabric, Power BI and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session with WebFetch. "Last updated" dates as shown on the page.

1. Connect to semantic models in the Power BI service from Power BI Desktop (last updated December 3, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-report-lifecycle-datasets (S)
2. Use composite models in Power BI Desktop (last updated December 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models (S)
3. Compare live connection and DirectQuery (last updated November 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-live-connect-dq-datasets (S)
4. Semantic models in the Power BI service (last updated October 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-understand (S)
5. Build permission for shared semantic models (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions (S)
6. Power BI usage scenarios: Managed self-service BI (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-usage-scenario-managed-self-service-bi (S)
7. Publish semantic models and reports from Power BI Desktop (last updated April 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-upload-desktop-files (S)
8. Semantic model details (OneLake catalog item details; last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-details-page (S)
9. Design refreshable reports in Excel with Power BI data (last updated April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-analyze-power-bi-datasets-excel (S)
10. Impact analysis (last updated May 23, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/impact-analysis (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Fabric Community threads "DirectQuery Semantic Model", Microsoft Learn "Building reports" (Fabric fundamentals).

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 5 "Semantic models" ("The shared model behind your reports"). Videos: eoM5ld1JFNs "Power BI Semantic Models Simply Explained" (13:50) and svUV-W5thzM "What is a Semantic Model? Power BI & Fabric Explained" (14:35). No English summary and no German transcript for either video; only titles were used. Statements in the videos could not be checked. If they show automatically created default semantic models in Fabric, that is outdated (see the Fabric course article).
- Angle and boundaries: report-author view (live connection, thin reports, report measures, composite models on semantic models, republish risk, impact analysis). Definition in Fabric, endorsement levels, refresh and size limits, web modeling and default semantic model retirement are in the sister article fabric-semantic-model (linked, not repeated). Storage modes (unit 13), star schema (unit 6), relationships (unit 7), calculated columns vs measures (unit 9), calculation groups (unit 11), licensing (unit 14), RLS (unit 15), PBIP and Git (unit 16) are only linked.
- Source [1] says report authors in a live connection "can only create measures (Report Measures), calculated columns, visual calculations, and calculated tables", but the same page says you "can't add new columns or tables". The article follows the composite model page [2] (local model needed for new columns) and mentions only report measures and visual calculations for pure live connections. Recheck.
- Source [7] footer date (April 2, 2026) differs from its metadata (ms.date December 1, 2025); footer date used.
- Our recommendation, not from a source: the six split steps, report measure rules, "when to extend and when to ask" table, the worked example (illustrative), checklist and common mistakes.
- Volatile: tenant setting names, chain length, licensing for composite viewers, OneLake catalog UI. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the unit video titles and 10 Microsoft Learn sources opened today with WebFetch. No big source article existed for this course. Read the sister article fabric-semantic-model first; facts (Build paths, F64 threshold) kept consistent.
- Internal links: course page (2x), units 4 (previous), 6 (next), 7, 9, 11, 13, 14, 15, 16 (slugs from `artikel-slugs.txt`; written in parallel); Fabric Analytics Professional fabric-semantic-model (1x in the article, 1x in the competitive analysis); entities semantic-model, power-bi-desktop, power-bi-service, directquery, excel, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,594.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked sources [1], [2], [5], [7], [8], [9], [10] with WebFetch. All quotes, menu paths, tenant setting names, Build paths, F64 threshold for free viewers, chain length three, 50,000 cardinality guidance, RLS and calculation group limits and impact analysis behavior confirmed. No corrections needed.
- Writer note on live connection: [1] still contradicts itself (it says you "can't add new columns or tables" and in the next sentence lists calculated columns and calculated tables). The article keeps the conservative reading from [2] (new columns and tables need a local model). Left as is; recheck when [1] is updated.
- Excel page [9] also names "Allow XMLA endpoints and Analyze in Excel with on-premises datasets" for on-premises datasets; not needed for the article's cloud scenario.
- Consistent with fabric-semantic-model (Build paths, F64).
- Word count (`wc -w`, H1 to end of conclusion): 4,594.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2 (short answer and takeaways). Meta title 50 and description 152 characters, keyword in H1, intro and H2s, 6 FAQ, course page 2x, prev (unit 4) and next (unit 6) links correct.
- Fixed a dangling paragraph ("That is how one revenue figure becomes three") that had no antecedent.
- Expert fix: the split procedure said to copy report pages from one file into another, which Power BI Desktop does not support across files. Now: delete all queries in the report file and connect it live to the published model, so visuals with matching table and field names keep working (our recommendation).
- Trimmed two filler phrases. No overlap with fabric-semantic-model found beyond the linked Build paths and F64 threshold.
- Word count (`wc -w`, H1 to end of conclusion): 4,595.
- No exam codes, no certification names, no em dashes, no YouTube links.
