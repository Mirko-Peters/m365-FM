---
title: "Dataverse Prompt Columns: Setup, Limits and When to Use Them"
summary: "Dataverse prompt columns store AI output generated from other columns of a row. How to create one, what it costs, its limits and when Power Fx fits better."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [dataverse-prompt-columns, dataverse, power-fx, copilot-credits, ai-form-fill-assistance, generative-pages]
video: Mso_B4U4wpo
video_title: "Stop Writing PowerFX: 4 New AI Tools for Power Platform"
video_date: 2026-10-26
keypoints:
  - "A Dataverse prompt column is a column with the data type Prompt that stores an AI response generated from other columns of the same row."
  - "A prompt column runs when a row is created or when a referenced input column changes. Generation progress is tracked in Status and Details columns."
  - "A table can have up to five prompt columns. Formula, file, image and other prompt columns can't be used as inputs."
  - "Each run consumes AI Builder credits and Copilot Credits. AI Builder seeded credits and capacity add-ons reached end of life on 11/01/2026, so plan for Copilot Credits."
  - "Prompt columns aren't audited and can't be run on demand. Changing the prompt doesn't recalculate existing rows until an input column changes."
  - "Formula columns stay the right choice for deterministic logic. Prompt columns fit text generation, summaries and classification."
faq:
  - q: "Does changing the prompt update the values in existing rows?"
    a: "No. Microsoft states that changing a prompt definition doesn't recalculate existing values until a referenced column is updated. To fill or refresh existing rows, use the bulk option for existing records, which runs as a system job and must be allowed in the environment settings first."
  - q: "Can I use a prompt column as input for another prompt column?"
    a: "No. Prompt columns, formula columns, file columns and image columns can't be inputs. If you select one, its input is ignored. Chain the logic through a regular text column that a flow or plug-in fills instead, or keep one prompt that reads the original columns."
  - q: "Why does my prompt column show no value after I saved the row?"
    a: "The value isn't written in the same step as the save. Check the Status column: 1 means in progress, 3 means failed, 2000 means a filter condition wasn't met and 2001 means no referenced input column changed. Also confirm the environment still has AI Builder or Copilot Credits."
  - q: "Can I create prompt columns in a production environment with blocked customizations?"
    a: "Not directly. The Block unmanaged customizations setting must be disabled to create or edit prompt columns. In locked environments, build the column in development and move it with a solution. Imported prompt columns require review before processing by default."
  - q: "Are prompt column values checked by a person before they are used?"
    a: "Not automatically. Microsoft recommends that a human reviews generated content before it is published, sent to a customer or used for business decisions. Build that review into the app or flow that consumes the column."
---

Dataverse prompt columns are columns with the data type **Prompt**: you write a natural-language instruction that references other columns, and an AI model stores its answer in the row. Use them for text that needs judgment, such as summaries, replies or classifications. Keep deterministic math and rules in Power Fx formula columns.

In short: you create one in make.powerapps.com as a new column with the data type **Prompt**. It runs when a row is created or a referenced input column changes, and a table can hold up to five. Prompt columns don't replace Power Fx. They take over the jobs that formulas were never good at.

## What are Dataverse prompt columns?

A prompt column is an AI-powered Dataverse column that generates a response from input columns of the same table and saves it persistently. Apps, flows and reports read it like any other column.

Microsoft lists four typical uses: customer support replies, content drafts, data analysis and classification, and workflow automation. The prompts use models powered by Azure Foundry, and the column follows the same licensing model as [AI Builder](https://www.m365.fm/entity/ai-builder/) prompts. If you are new to tables and columns, start with [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## How do you create a Dataverse prompt column?

You add it like any other column in make.powerapps.com and choose **Prompt** as the data type. A few prerequisites must be in place first.

**Before you start:**

- The **Copilot** and **AI Prompts** features are turned on in the environment's Features settings.
- **Block unmanaged customizations** is disabled.
- Dataverse is installed and the environment is in a supported region.

**Steps from Microsoft Learn:**

1. In Power Apps, select **Tables** and open or create a table.
2. Select **New** > **Column**, then enter a display name and description.
3. Under **Data type**, select **Prompt**.
4. Clear **Allow form fill assistance**.
5. Select **+Add new prompt**, write the prompt, and select **Save**.
6. Select **Save** on the column properties page.

Every prompt keeps one required text input, `PromptColumnRecordId`, which filters on the table's primary column. If you remove it, the column won't save. Select **+Add content** to insert the columns the model should read. A practical rule: reference every column the answer depends on, because the model only sees what you pass in.

## When does a prompt column generate its value?

A prompt column runs when a row is created or when at least one referenced input column changes. If none of those columns change, it doesn't run and consumes no credits.

The value isn't written in the same step as the save. Two system columns, `(columnName)_PromptColumnStatus` and `(columnName)_PromptColumnDetails`, show progress:

| Status | Meaning |
|---|---|
| 0 | Not started |
| 1 | In progress |
| 2 | Completed |
| 2000 | Completed, skipped because the filter condition wasn't met |
| 2001 | Completed, skipped because no referenced input changed |
| 3 | Failed |

With a filter condition, Dataverse checks the filter first and runs the prompt only for eligible rows. For existing data, **Also generate values for Existing records in bulk** starts a system job. The environment setting **Allow bulk processing of existing records** is off by default, and **Require review before processing imported prompt columns** is on by default.

## What are the limits of prompt columns?

These limits decide where a prompt column is safe to use.

- Up to **five prompt columns per table**.
- Formula, file, image and other prompt columns can't be inputs. Their input is ignored.
- Prompt columns **aren't audited**.
- **No on-demand runs.** Editing the prompt doesn't recalculate existing rows until an input column changes.
- The underlying prompt capability can be subject to usage limits or capacity throttling.

Microsoft also recommends human review before generated content is published, sent to customers or used for business decisions. My recommendation: never let a prompt column write the final value of a compliance-relevant field. Let it propose, and let a person or a deterministic rule decide.

## How much do Dataverse prompt columns cost?

Testing a prompt in the designer is free. Each real execution consumes AI Builder credits and/or [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), and you can review consumption in Power Automate under **Automation center** > **AI Builder activity**.

The credit model is changing. AI Builder capacity add-ons and seeded credits reached end of life on 11/01/2026. Existing seeded credits are honored through the end of the contract term, and credits from active capacity add-ons stay usable until those licenses expire. In Power Apps and Power Automate, AI Builder features consume AI Builder credits first, then Copilot Credits. Without either, usage is blocked. Because every row create or input change triggers a run, a busy table can consume credits fast. Use a filter condition so only rows that need AI get processed.

## Prompt column vs formula column: which should you use?

Use a formula column when the answer must be exact and repeatable. Use a prompt column when the answer is language or judgment.

| | Formula column | Prompt column |
|---|---|---|
| Logic written in | [Power Fx](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/) | Natural-language prompt |
| Output | Text, number, float, Yes/No, choice, date/time | AI-generated response |
| Same input, same output | Yes | Not guaranteed, generated text can vary |
| Runs | Without AI credits | On create or input change, consumes credits |
| Typical job | Totals, status labels, date math | Summaries, drafts, classification |
| Key limit | 1,000 characters, chain depth 10 | Five per table, not audited |

A formula like `Price * Units` should never become a prompt. A welcome message for a new hire, a one-line summary of a long case description or a category guess from free text is where prompt columns earn their cost.

## How do prompt columns fit with the other AI tools in Power Platform?

Prompt columns work at the data layer. Microsoft documents three related tools at other layers:

- **AI form fill assistance** suggests values for blank fields in model-driven forms. Smart paste reads text or images from the clipboard (preview). Suggestions aren't saved until the user accepts them, and lookup columns aren't supported in apps.
- **Generative pages** generate React code for pages in model-driven apps from a description, with up to six Dataverse tables per page. They aren't supported in canvas apps.
- **Child and connected agents** in Copilot Studio let a main agent delegate to specialized agents. Microsoft suggests connected agents when tool selection degrades, roughly above 30 to 40 actions.

My rule of thumb: start with the prompt column, because it is the smallest change with the clearest cost, and move to pages or agents once the data side is stable.

## Sources

- [Prompt columns in Microsoft Dataverse (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/prompt-column)
- [Prompts overview (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/prompts-overview)
- [End of AI Builder credits (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/endofaibcredits)
- [Formula columns (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns)
- [Use AI form fill assistance (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/user/form-filling-assistance)
- [Generative pages in model-driven apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/generative-pages)
- [Add other agents in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/authoring-add-other-agents)
