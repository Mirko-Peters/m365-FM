# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI-First App Design in Power Apps: Form Fill and Confidence (59 characters) |
| Meta description | Let AI fill in Power Apps forms with smart paste and files, then design for uncertain answers with confidence scores and human review. (134 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/ai-first-app-design/` |
| Main keyword | AI-first app design |
| Search intent | How-to and concept: "How do I design a Power Apps app where AI fills in data, and how do I handle answers that are only probably right?" Audience: new makers and business owners of model-driven apps and flows |
| Secondary keywords | AI form fill assistance, smart paste Power Apps, Power Apps AI data entry, AI Builder confidence score, probabilistic design Power Platform, human in the loop Power Automate, AI functions Power Fx |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4596 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI-first app design Power Apps AI form fill smart paste confidence human review". The first page holds the Microsoft Learn article on AI form fill assistance in several locales, its responsible AI FAQ, a Dynamics 365 Field Service variant of the same feature, a 2024 release plan entry, Power Platform blog posts (including an April 2026 post on AI, Copilot and agents in Power Apps) and a separate search result set for AI Builder confidence scores (Learn pages on interpreting confidence scores and using document processing in flows).

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: AI form fill assistance | 1,200 | exact prerequisites, limits, licensing, admin location | user view only, no advice on table design, no link to confidence or review patterns |
| Learn: responsible AI FAQ | 600 | states that users must accept every suggestion | no practical guidance |
| Learn: confidence score pages | 500 to 1,500 | defines the score, shows where to read it | no thresholds, no routing pattern, no beginner framing |
| Power Platform blog posts | 800 to 1,500 | announcements and screenshots | marketing tone, no limits or costs |

**Gaps this article fills:** No page connects the two halves of the topic. Form fill pages explain the buttons. Confidence pages explain a number between 0 and 1. Nobody explains to a beginner how to design an app and a flow so that AI output is treated as a suggestion with a known level of doubt. This article adds a deterministic vs probabilistic table, a column design checklist for better suggestions, a three-zone routing pattern with thresholds you set yourself, the "AI extracts, rules check" pattern, two worked examples and the December 2026 license and credit line. Copilot for building apps (unit 12) and agents (units 14 to 17) are only linked.

---

# AI-First App Design in Power Apps: Let AI Fill In Data and Plan for Doubt

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** AI-first app design means you plan an app for input that arrives as emails, PDFs and screenshots, and for AI answers that are only probably right. In model-driven Power Apps, AI form fill assistance reads pasted text or an uploaded file and suggests values for empty fields, which the user must accept before anything is saved [1][2]. In flows, AI Builder returns a confidence score between 0 and 1 for each extracted value [5], so you can let high scores pass, send medium scores to a person and reject the rest.

> **Key takeaways**
> - AI form fill assistance has three sources: your recent app usage, smart paste from the clipboard and uploaded files [1].
> - Suggestions are never saved on their own. The user accepts, overwrites or clears them [1][2].
> - It needs the modern look, an admin setting, a column setting and a Power Apps premium license for each user (as of December 2026) [1].
> - Clean column names and choices give better suggestions. The AI can only fill what your table describes well.
> - For flows, read the confidence score of each AI value and route by thresholds you choose. Microsoft gives no default threshold [4].
> - Let AI extract and let fixed rules check. Keep a person in the loop for anything expensive or hard to undo.

> **About this unit:** This is unit 13 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you let AI fill in data and learn to design apps for answers that are probabilistic. The previous unit shows how to [build apps and formulas with Copilot](https://www.m365.fm/learn/course/power-platform-foundations/copilot-in-power-apps/). The next unit builds [your first agent in Copilot Studio](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/).

## Why classic forms struggle with real input

The first video in this unit opens with a scene every Power Apps user knows. You select **New**, a form opens, and you turn into a typist. The customer's name, phone number and address sit in a forwarded email or a PDF. You copy each value, find the right field, paste it and fix the formatting. Then you do it again for the next record.

Forms were built for structured input. Real input is not structured. It arrives as an Outlook thread, a Teams chat, a scanned delivery note or a photo of a business card. A person has to read it, decide what each part means and place it in the right column. That step is slow, and it is where typos enter your data. "Contoso" and "Contosso" both pass a text field. Your Power BI report later counts two customers.

The usual reaction is more rules and more training. The video's point is that this treats a design problem as a skills problem.

That is the first half of AI-first design: let AI do the reading and mapping. The second half is less obvious. AI output is a guess with a level of certainty. Your app and your flows must be designed to handle that.

## Deterministic and probabilistic: the mindset shift

The second video calls this "the probability shift". Classic Power Platform logic is deterministic. A condition asks "is this value equal to A?" and gets yes or no. AI logic is probabilistic. It asks "how much does this look like A?" and returns an answer plus a measure of how sure it is.

| | Deterministic logic | Probabilistic logic |
|---|---|---|
| Typical tool | Conditions in a flow, Power Fx `If`, required fields, business rules | AI form fill, AI Builder models, prompts, AI functions in Power Fx |
| Question it answers | Is the input exactly right? | What is the input most likely to mean? |
| Output | The same result every time for the same input | A suggestion, often with a confidence score |
| Fails when | The input deviates slightly, such as a changed email signature | The input is ambiguous, unusual or out of scope |
| How you make it safe | Test every branch | Set thresholds, check with rules, keep a reviewer |

Neither column is better. The video uses the picture of an orchestra: deterministic conductors managing probabilistic musicians. The flow or the form is the conductor and decides what happens next. The AI step is one musician whose output is checked before it changes anything important.

Two habits follow from this:

1. **Never wire AI output straight into a final action.** An AI value goes into a field, a variable or a review list first. Then a rule or a person decides.
2. **Design for doubt from day one.** Ask for every AI step: what happens when the AI is unsure, or wrong? If the answer is "nobody notices", the design is not finished.

## AI form fill assistance: what it does

The first video calls the feature an "AI data entry agent". Microsoft Learn does not use that name. The feature is called **AI form fill assistance**, and its parts are form fill suggestions, **smart paste** and **Files** [1]. Use the official names when you search for help or talk to your admin.

Form fill assistance "suggests AI-generated content for fields" in model-driven app forms [1]. It works in three ways [1]:

| Source | What the user does | What the AI uses |
|---|---|---|
| Form fill suggestions | Opens a form and starts working | The user's recent app usage, data already in the form, frequently used data |
| Smart paste (preview) | Copies text or an image, then selects the smart paste icon or presses Ctrl+V without a field selected | The clipboard content |
| Files | Selects a file in the form fill assist toolbar or drags it there | The file content (.txt, .docx, .csv, .pdf, .png, .jpg, .jpeg, .bmp) |

How a suggestion looks and behaves [1]:

- Suggestions appear inline in the fields of the open tab only.
- An information icon next to each suggestion is a citation. It names the source, such as "Records you have updated recently" or "Clipboard".
- The user accepts one suggestion with **Accept** (or Enter), or all of them with **Accept all suggestions**. **Clear all suggestions** removes them.
- Typing over a suggestion replaces it.
- Suggestions are not saved until accepted. If you leave the form with pending suggestions, a prompt asks whether to discard them.

If you paste into a selected field, you get a normal paste, not smart paste [1]. That detail matters in training. Users who click into the first field out of habit never see the feature.

A preview also brings this help into Microsoft Copilot: agents in Copilot Chat can show an app form and suggest values from emails, chats or documents. It needs an apps agent set up by a maker and rolls out by region [1]. Watch it, but do not start there.

## Turn it on: the admin and maker steps

Before anyone sees a suggestion, four conditions must be true [1]:

1. **Modern look.** The app runs with the modern, refreshed look. The app designer notes that this setting is hidden and ignored from the 2026 release wave 1 onward, when the new look becomes mandatory [3].
2. **Environment or app setting.** At least one AI form fill assistance setting is turned on.
3. **Column setting.** The column has **Allow form fill assistance** enabled.
4. **License.** Each user has the right license (see the licensing section).

**Where the admin settings live (as of December 2026).** The main admin control is moving to the Power Platform admin center under **Copilot** > **Settings** > **Power Apps** > **Data entry**. The rollout is gradual [1]. The older switches for **Smart paste** and the **form fill assist toolbar** sit under **Environment** > **Settings** > **Product** > **Features** [1]. If you cannot find the new page yet, look there.

**Per app, in the app designer.** Makers can also set these features for a single app. Open the app in the app designer, select **Settings** on the command bar, then **Features** [3]. The **Form fill assist toolbar** setting shows the toolbar with smart paste and files at the top of forms [3]. Select **Publish** to activate a settings change [3].

**Setup checklist**

- [ ] Confirm the app is a model-driven app on Dataverse. Canvas apps are not covered by this feature [1].
- [ ] Ask your admin which data entry settings are on in the environment.
- [ ] In the app designer, turn on the form fill assist toolbar if you want files and smart paste visible.
- [ ] Turn on **Allow form fill assistance** for each column you want filled.
- [ ] Check that pilot users have a Power Apps premium license.
- [ ] Publish the app and test with a real email and a real PDF.

## AI-first app design starts with the table

The first video makes a point that is easy to miss. The AI maps text to your schema. It reads your form and your columns to decide where a value belongs [1]. If your schema is unclear, the suggestions are unclear too. A column called "Territory ID V3" tells the AI nothing. A column called "Sales region" with the choices North, South, East and West tells it a lot.

Fix the table before you touch the AI settings. Use this checklist before you switch the feature on.

**Column design checklist**

| Check | Why it helps | Example |
|---|---|---|
| Plain display names | The AI and the user both understand the field | "Invoice due date" instead of "DD_INV2" |
| One meaning per column | No guessing between two similar fields | Separate "Billing email" and "Contact email" |
| Choices instead of free text where possible | The AI picks from a fixed list, and reports stay clean | Country as a choice, not text |
| Supported field types | Only text, numeric, choice and date fields get suggestions in apps [1] | Lookups are filled only in Copilot Chat [1] |
| Form layout by topic | Suggestions cover the open tab only [1] | Put all supplier details on one tab |
| Column security reviewed | Fields with column security get no suggestions [1] | Bank details stay manual |

Two limits shape what you can automate. Form fill works on main forms and quick create forms only [1]. Fields with column security are not supported [1]. In practice that is reasonable. The most sensitive fields, such as bank account numbers, should be typed or checked by a person anyway.

Files with sensitivity labels are not supported either [1]. If your company labels all supplier contracts as Confidential, users cannot drop those PDFs into the toolbar. Plan for that in your pilot, or the feature looks broken to the very people you want to convince.

## Confidence scores: how AI tells you it is unsure

Form fill puts a person in front of every value. Flows often run with nobody watching. For those, you need a number that says how sure the AI is.

AI Builder document processing returns two outputs for each extracted field in Power Automate: the value and a confidence score. The confidence score is "a value in the range of 0 to 1". "Values close to 1 indicate greater confidence that the extracted value is accurate" [5]. In the flow designer you find it in dynamic content as **<field name> confidence score** [5]. Table cells have their own score [5].

Microsoft describes how to use the score in general terms. Confidence scores "help prioritize reliable outputs, guide human review, and improve accuracy" [4]. The score is calculated from what the model saw in training, such as how often a field had a value, and from the document at hand [4]. What Microsoft does not give is a threshold. There is no official "accept above 0.8" rule [4]. You set it yourself, based on tests with your own documents.

That is where the second video's three zones help. Translate them into your own numbers:

| Zone | Example threshold (yours to set) | What the flow does |
|---|---|---|
| Green | Score of 0.85 or higher on all key fields | Writes the record automatically and logs the scores |
| Yellow | Between 0.60 and 0.85 on any key field | Creates the record as "To review" and notifies a reviewer |
| Red | Below 0.60, or a key field is empty | Rejects automatic processing and sends the document to a person |

The video's homework uses 85% as the green line. That is a sensible start, not a Microsoft number. Test with 30 to 50 real documents, compare the AI values with the truth, and move the lines until the green zone holds almost no errors.

Three rules make thresholds useful:

1. **Score key fields, not every field.** The invoice total and the supplier matter more than the delivery note number. Route on the minimum score of your key fields.
2. **Log the scores.** Write them to the record or a log list. After a month you can see whether your thresholds are too strict or too loose.
3. **Retrain or fix the source when red is frequent.** For low table scores, Microsoft suggests checking that tables are tagged correctly and adding training documents that contain the table [4].

Not every AI output has a score. Prompts and the AI functions in Power Fx return text, not a confidence number [6][7]. For those you use the next pattern instead.

## AI extracts, rules check

The second video calls this the dual-path pattern. The AI does the reading. Fixed, deterministic rules then check the result before it is used. This catches two kinds of errors: values the AI misread and values it invented.

Typical checks that cost nothing and catch a lot:

- **Format:** Is the IBAN the right length? Is the date a real date and not in the future for an invoice date?
- **Range:** Is the total between 0 and the usual maximum for this supplier?
- **Lookup:** Does the supplier name match an existing supplier record? A similar but different name goes to review.
- **Cross-check:** Do line items add up to the total?
- **Required fields:** Are all key fields filled?

In a flow, these are ordinary **Condition** actions after the AI step. Microsoft's own document processing guide shows a Condition on a checkbox value as an example of acting on AI output [5]. In a model-driven app, required columns and your existing validation still apply after the user accepts suggestions, because the suggestion only fills the field.

In canvas apps you can use AI directly in formulas. Dataverse provides prebuilt AI functions that need no training: **AIClassify**, **AIExtract**, **AIReply**, **AISentiment**, **AISummarize**, **AISummarizeRecord** and **AITranslate** [6]. In canvas apps you add the **Environment** data source and call them as behavior functions, for example `Set(Category, Environment.AIClassify({Text: TextInput1.Text, Categories: ["Problem", "Billing", "How To", "Licensing"]}).Classification)` [6]. Note that Learn says AIExtract "is still in development and might not operate properly" [6]. Custom prompts can also be called from a canvas app with `.Predict` [7].

The AI-first habit here: put the AI result in a variable, show it to the user, and use it only after a rule or the user confirms it. A classification that routes a ticket is fine to automate. A classification that closes a ticket is not.

## Human in the loop, sized to the risk

A person in the loop sounds slow. It does not have to be. The trick is to review only what needs it, and to make the review fast.

| Risk of a wrong value | Review pattern | Example |
|---|---|---|
| Low, easy to fix later | No review, sample check once a week | Tagging the category of an internal request |
| Medium | Review only the yellow zone | Supplier master data from an onboarding email |
| High, money or legal impact | Review every record, AI only prepares | Payment details, contract dates, personnel data |
| Irreversible | AI never acts; a person decides with AI as a helper | Deleting records, sending money |

Form fill already follows the strictest pattern. Users "always need to choose to accept these suggestions in order to save them, otherwise these suggestions automatically get discarded" [2]. Microsoft's responsible AI FAQ adds the user's duty: "Users should ensure these suggestions are accurate and appropriate before accepting them" [2]. Build that into training. **Accept all suggestions** is a convenience, not a check.

Make the review fast:

- Show the source next to the value. Form fill does this with its citation icon [1]. In a review list, store a link to the original file.
- Show the confidence score so reviewers look at weak fields first.
- Keep the review screen short. Only the fields that failed a check or a threshold.
- Measure how often reviewers change a value. If they rarely do, widen the green zone. If they often do, narrow it.

Unit 16 shows how agents and flows can route such review steps, and the sister course goes deeper into approvals. For now, a SharePoint list or a Dataverse view called "To review" is enough.

## Worked example 1: supplier onboarding with smart paste

**Situation.** A purchasing team of eight people creates about 40 new supplier records per month in a model-driven app. The details arrive by email: company name, address, VAT number, contact person, phone, email and payment terms. Typing one record takes about six minutes. Duplicates and typos are common.

**Design steps.**

1. **Fix the table first.** Rename columns such as "Addr1" to "Street address". Turn "Payment terms" into a choice column (14 days, 30 days, 60 days). Add a description to each column.
2. **Mark the columns.** Turn on **Allow form fill assistance** for name, address, VAT number, contact, phone, email and payment terms [1]. Leave bank details without it and protect them with column security.
3. **Put the fields on one tab.** Suggestions cover the open tab only [1].
4. **Enable the features.** The admin turns on smart paste and the form fill assist toolbar for the environment, or the maker enables the toolbar for this app in **Settings** > **Features** [1][3]. Publish.
5. **Check licenses.** All eight users need a Power Apps premium license [1].
6. **Train in five minutes.** Copy the whole email, open a new supplier form, do not click a field, press Ctrl+V. Read each suggestion and its citation, then accept.
7. **Keep a rule.** A duplicate detection rule or a simple view of suppliers with the same VAT number catches the rest.

**Result to expect.** Errors drop but do not vanish, because the user still reads every value. Time ten records before and ten after. That number is your business case.

## Worked example 2: invoice intake with a confidence threshold

**Situation.** Finance receives about 300 supplier invoices per month as PDFs in a shared mailbox. Today someone types the supplier, invoice number, date and total into a list.

**Design steps.**

1. Build a flow that starts when an email with an attachment arrives.
2. Add the AI Builder **Process documents** action with the invoice model and pass the file content [5]. Use the **Pages** parameter if the invoice is always on the first page. Microsoft notes that a page range can lower the cost of prediction [5].
3. Read the value and the **confidence score** for the four key fields [5].
4. Compute the lowest of the four scores.
5. Check with rules: the supplier exists, the total is a number above zero, the date is not in the future.
6. Route by zone. Green (all scores 0.85 or higher and all rules pass): create the record with status "Captured". Yellow: create the record with status "To review" and post a message to the finance channel. Red: move the email to a "Manual" folder.
7. Write the four scores to hidden columns on the record.

**After one month.** Compare reviewer corrections with the scores. If green records never needed a correction, keep the threshold or lower it a little. If some did, raise it. This is the second video's homework in practice: add one threshold to your most failure-prone flow and send low-confidence cases to a review list.

**Cost check.** Microsoft's pages disagree on the flow license. The licensing page says "A Power Automate flow that uses any AI Builder action is a premium flow" [9]; the AI Builder credits page says adding an AI Builder action "doesn't transform it into a premium flow" [11]. Confirm with your admin. Invoice analysis costs 8 Copilot Credits per page, or 32 AI Builder credits per page where those still exist (as of December 2026) [9]. At 300 one-page invoices, that is 2,400 Copilot Credits a month, about $24 at the pay-as-you-go rate of $0.01 per credit [9].

## Common mistakes

1. **Switching on form fill before fixing the schema.** Cryptic column names produce weak suggestions. Clean names and choices first.
2. **Training users to click into a field and paste.** That is a normal paste. Smart paste works when no field is selected or via its icon [1].
3. **Treating "Accept all" as a review.** The user is responsible for each accepted value [2].
4. **Promising it for canvas apps.** Form fill assistance is a model-driven app feature [1]. Canvas apps use AI functions or prompts instead [6][7].
5. **Expecting suggestions for secured or lookup fields, or from labeled files.** None of them are supported in apps [1].
6. **Writing AI output straight into a final action.** Always check with a rule or a person first.
7. **Copying a threshold from a video.** 85% is a starting point. Microsoft gives no default [4]. Test with your documents.
8. **Not logging scores.** Without a log, you cannot tune thresholds or prove the design works.

## Limits and licensing (as of December 2026)

**Status.** Form fill assistance is generally available in Dynamics 365 apps and a "production ready preview" in Power Apps [1]. Smart paste is labeled preview [1]. Form fill with agents in Microsoft Copilot is a preview that rolls out by region [1]. Microsoft also warns that "due to high demand, this feature might be unavailable intermittently" [1].

**License for form fill.** In a Power Apps model-driven app, each user needs a Power Apps premium license. In a Dynamics 365 app, a Dynamics 365 enterprise or premium license. Without it, the feature is hidden. Enforcement rolls out gradually after general availability [1]. Usage "might be subject to service limits or throttling" [1]. The first video says each smart paste uses your tenant's AI capacity. Neither the Learn page [1] nor the Power Platform licensing FAQ [12] says that form fill consumes AI Builder or Copilot Credits. They name only the license and service limits. Ask Microsoft or your partner before you budget for it.

**AI Builder and credits.** AI Builder features in Power Apps and Power Automate first use AI Builder credits and then fall back to Copilot Credits. If neither is available, usage is blocked [8]. AI Builder capacity add-ons ended for new customers on November 1, 2025, and add-ons and seeded credits reached end of life on November 1, 2026. Existing credits stay usable until the contract term ends [8]. The features themselves continue, "using Copilot Credits" [8]. Building and testing models and prompts does not consume credits. Running them does [9].

**Prompts and AI functions.** Prebuilt prompts such as the AI functions need an environment in a supported region, a Power Apps or Dynamics 365 license and a Dataverse database [10]. Custom prompts run on Azure OpenAI models and are "limited to some regions" [7].

**Language and content.** The first video says the model works best on English business content and struggles with deep technical jargon. We found no Microsoft statement on this. Test with your own languages and documents.

## FAQ

### What does AI-first app design mean?

It means you design an app for unstructured input and for AI answers that are only probably right. AI reads emails or files and suggests values. Rules, confidence thresholds and people decide what is saved or acted on.

### What is AI form fill assistance in Power Apps?

It is a model-driven app feature that suggests values for empty form fields. Suggestions come from your recent app usage, from text or an image you paste with smart paste, or from an uploaded file. Nothing is saved until you accept it [1].

### How do I enable smart paste in Power Apps?

An admin turns on the data entry settings in the Power Platform admin center (**Copilot** > **Settings** > **Power Apps** > **Data entry**, rolling out) or the older settings under **Environment** > **Settings** > **Product** > **Features**. The column also needs **Allow form fill assistance**, and the user needs a Power Apps premium license [1].

### Does AI form fill work in canvas apps?

No. It is documented for model-driven apps [1]. In canvas apps you can call AI functions such as AIClassify or AISummarize through the Environment data source, or a custom prompt with `.Predict` [6][7].

### What is a good confidence score threshold in AI Builder?

Microsoft does not publish one [4]. Scores range from 0 to 1 [5]. Many teams start at 0.85 for automatic processing and send lower scores to review, then adjust after testing with real documents.

### Is the Power Apps AI data entry agent the same as form fill assistance?

Yes. "AI data entry agent" is the name used in the course video. Microsoft calls the feature AI form fill assistance, with smart paste and Files as its parts [1].

### Do AI Builder features still work after AI Builder credits end?

Yes. The features continue and draw Copilot Credits once your AI Builder credits are gone. Without either, usage is blocked [8].

## Conclusion and next steps

AI-first app design rests on two ideas. First, let AI read the messy input: smart paste and files turn an email or a PDF into suggested field values, and the user accepts what is right. Second, design for doubt: read the confidence score where there is one, check AI output with simple rules, and size human review to the risk. Start with a clean table, add one AI step, and measure before you widen it.

**Your next steps:**

1. Pick one model-driven app form and rename three unclear columns.
2. Ask your admin which data entry settings are on, and test smart paste with a real email.
3. Add a confidence threshold and a "To review" route to one flow that uses AI Builder.
4. Continue with [unit 14: your first agent](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/), and read [unit 16 on agents or flows](https://www.m365.fm/learn/course/power-platform-foundations/agents-vs-workflows/) before you automate review steps. If you are unsure whether your data belongs in Dataverse at all, revisit [unit 6 on Dataverse](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/). Track your progress on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

Related on m365.fm: [From zero to MVP: building your first AI Builder app](https://www.m365.fm/community/u/mirko-p/blog/from-zero-to-mvp-building-your-first-ai-builder-app-in-minutes/) · Podcast: [Fix Power Apps data entry: use this AI agent](https://www.m365.fm/show/episodes/fix-power-apps-data-entry-use-this-ai-agent/) · [AI Builder simply explained](https://www.m365.fm/show/episodes/ai-builder-simply-explained/) · Glossary: [AI Builder](https://www.m365.fm/entity/ai-builder/), [model-driven app](https://www.m365.fm/entity/model-driven-app/), [confidence score](https://www.m365.fm/entity/confidence-score/), [human in the loop](https://www.m365.fm/entity/human-in-the-loop/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026 and marked (S) = opened and checked by this author today. Where marked "GitHub source", the page was read from its public Microsoft Learn source file at raw.githubusercontent.com/MicrosoftDocs because the shared web fetch budget was used up; the date is the `ms.date` of that file.

1. Use AI form fill assistance feature in model-driven apps (ms.date October 29, 2026; content from the shared include `form-filling-assistance.md`). Microsoft Learn. https://learn.microsoft.com/power-apps/user/form-filling-assistance (S, GitHub source: powerapps-docs)
2. FAQ about form fill assistance (ms.date May 28, 2025). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/common/faq-from-filling-assistance (S, GitHub source: powerapps-docs)
3. Manage model-driven app settings in the app designer (ms.date April 2, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/model-driven-apps/app-properties (S, GitHub source: powerapps-docs)
4. Interpret confidence score (last updated January 14, 2026). Microsoft Learn (AI Builder). https://learn.microsoft.com/en-us/ai-builder/interpret-confidence-score (S)
5. Use a document processing model in Power Automate (ms.date January 14, 2026). Microsoft Learn (AI Builder). https://learn.microsoft.com/en-us/ai-builder/form-processing-model-in-flow (S, GitHub source: ai-builder)
6. AIClassify, AIExtract, AIReply, AISentiment, AISummarize, AISummarizeRecord, and AITranslate functions (ms.date June 20, 2025). Microsoft Learn (Power Fx). https://learn.microsoft.com/power-platform/power-fx/reference/function-ai (S, GitHub source: power-platform)
7. Use your prompt in Power Apps (ms.date January 14, 2026). Microsoft Learn (AI Builder). https://learn.microsoft.com/ai-builder/use-a-custom-prompt-in-app (S, GitHub source: ai-builder)
8. End of AI Builder credits (ms.date October 2, 2026). Microsoft Learn (AI Builder). https://learn.microsoft.com/en-us/ai-builder/endofaibcredits (S, GitHub source: ai-builder)
9. AI Builder licensing and Copilot Credits, with the AI Builder capability rate table (ms.date September 8, 2026). Microsoft Learn (AI Builder). https://learn.microsoft.com/ai-builder/administer-licensing (S, GitHub source: ai-builder)
10. Prebuilt prompts (ms.date January 14, 2026). Microsoft Learn (AI Builder). https://learn.microsoft.com/ai-builder/prebuilt-prompts (S, GitHub source: ai-builder)
11. Licensing and AI Builder credits (ms.date October 8, 2026). Microsoft Learn (AI Builder). https://learn.microsoft.com/ai-builder/credit-management (S, GitHub source: ai-builder)
12. Power Platform licensing FAQs, section "Licensing for Copilot chat and form fill assistance in model-driven apps" (ms.date October 8, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq (S, GitHub source: power-platform)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 13 "AI data entry and AI-first design". Videos: QEUQi9gC8qQ "Stop Manual Data Entry! PowerApps AI Data Entry Agent" (23:05) and 8YetKeUFz7A "The Probability Shift: How AI is Rewriting Power Platform Design" (17:21). English summaries and German transcripts reviewed.
- Video flags: QEUQi9gC8qQ uses the name "AI data entry agent" (Learn: AI form fill assistance, smart paste, Files; explained in the text). It says each smart paste or upload consumes AI Builder or Copilot capacity; Learn names only the premium license and "service limits or throttling" for form fill, so the claim is flagged as unverified in the text. It calls the agent something that replaces human judgment; Learn requires explicit user acceptance of every suggestion (the article follows Learn). Its claim that the model works mainly on English business content is not confirmed by Learn (flagged). 8YetKeUFz7A cites "80% of enterprise data is unstructured" (not repeated) and refers to "Azure AI" confidence scores (Azure AI Foundry is now Microsoft Foundry; the article uses only AI Builder scores). Its 85% threshold is presented as the video's starting point, not as a Microsoft value.
- Boundaries: Copilot for building apps (unit 12), agents (units 14 to 17), Dataverse basics (unit 6) only linked. Approvals in depth belong to the sister course.
- Not from a source: the deterministic vs probabilistic table, the column design checklist rows beyond the documented limits, the zone thresholds (0.85 and 0.60 are our examples), the review sizing table, both worked examples and the time and volume figures in them (illustrations), the common mistakes (our guidance). The credit calculation in example 2 uses the rate table in [9].
- Source status: [4] opened with WebFetch; [1] to [3] and [5] to [12] read from their Learn source files on GitHub (raw.githubusercontent.com); ms.date values rechecked in Round A.
- Volatile: preview status of smart paste and form fill in Power Apps [1], admin location (rolling out) [1], license enforcement [1], credit rates [9], AI Builder credit calendar [8]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries and German transcripts of both videos, the "AI Builder and AI data entry" section of the m365.fm Copilot Studio guide (re-verified against [1], [8], [9]) and the sources above.
- Corrected after checking [1]: the admin location is rolling out to **Copilot** > **Settings** > **Power Apps** > **Data entry**; lookup fields are filled only in Copilot Chat; the new look becomes mandatory with 2026 release wave 1 [3].
- Internal links checked in repo data: course page (3x), units 12 and 14 (prev/next), 6 and 16 (slug list); blog post from-zero-to-mvp-building-your-first-ai-builder-app-in-minutes (data/sidebar_related.json, blog:mirko-p); episodes fix-power-apps-data-entry-use-this-ai-agent and ai-builder-simply-explained (e: keys in data/sidebar_related.json, /show/episodes/ path as used in other course articles); entities ai-builder, model-driven-app, confidence-score, human-in-the-loop, copilot-credits, power-apps-premium, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4540.
- Open: the form fill credit consumption question (video vs Learn) needs a Microsoft answer; sources read from GitHub should be reopened on Learn when the fetch budget allows.

### Round A: fact check 2026-12-04

- Rechecked [1] to [10] from their current GitHub sources (ms.date unchanged): form fill license, preview status, field types, toolbar setting, 2026 wave 1 new look, AIExtract note, confidence score range, Pages parameter, AI Builder credit calendar and the 8 Copilot Credits per page invoice rate all confirmed.
- Form fill credits: neither [1] nor the Power Platform licensing FAQ [12] (new) states any AI Builder or Copilot Credit consumption for form fill; they name only the license and service limits. The video claim stays flagged, now with both sources.
- Corrected: [9] calls a flow with an AI Builder action a premium flow, but [11] (new, ms.date October 8, 2026) says it doesn't become one. Worked example 2 now states the conflict and tells readers to confirm with their admin.
- Open: Microsoft's own pages conflict on the premium flow question.

### Round B: critic/SEO/expert 2026-12-04

- Short answer covers the search intent before the first H2; meta title 59 and description 134 characters confirmed; course page linked 2x; prev (unit 12) and next (unit 14) links correct.
- SEO: main keyword added to an H2 ("AI-first app design starts with the table"); new FAQ "What does AI-first app design mean?" (7 FAQs now).
- Trimmed repetition: common mistakes on secured/lookup fields and labeled files merged (both already explained in the body).
- Expert: no wrong statements found; the premium flow conflict between [9] and [11] stays open.
- Word count (`wc -w`, H1 to end of conclusion): 4596 (cap 4,600; no room for additions).
