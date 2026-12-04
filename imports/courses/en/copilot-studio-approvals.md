# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio AI Approvals: Multistage Agent Flows (51 characters) |
| Meta description | Build AI and multistage approvals in Copilot Studio agent flows: AI stage instructions, manager routing, conditions, limits, credits and safe design. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-approvals/` |
| Main keyword | Copilot Studio AI approvals |
| Search intent | Practical: "How do I build an approval in Copilot Studio where AI reviews requests and people make the final call, and what are the limits?" Audience: Power Platform makers, process owners, automation architects |
| Secondary keywords | multistage approvals agent flows, AI stage approval, run a multistage approval, AI approval instructions, expense approval Copilot Studio, Human in the loop connector, approvals with agents |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,094 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Copilot Studio multistage approvals AI approval agent flows" and "AI approvals Copilot Studio agent flows tutorial expense approval blog 2026". Page one: the Learn article "Multistage and AI approvals in agent flows (preview)", the Learn "FAQ for AI approvals", the Microsoft Copilot blog post "Build advanced approvals in agent flows" (May 2025), Microsoft's Copilot Studio lab "Expense Claims Agent with Approvals", two Cloud Wars news posts, one m365.fm episode page and a partner tutorial (Inogic, April 2026).

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Multistage and AI approvals in agent flows" (last updated June 30, 2026) | 2,000 | exact setup path, stage types, routing defaults, instruction tips, known limitations | reference style; no end-to-end build with a manager lookup; no cost guidance; no ALM workaround plan |
| learn.microsoft.com "FAQ for AI approvals" | 1,500 | intended uses, where not to use AI, data handling | no build steps; model list from 2025 |
| microsoft.github.io Copilot Studio lab "Expense Claims Agent with Approvals" (updated December 2, 2026) | 3,000 | full hands-on lab with an agent, policy file and manager stage | lab steps, little design guidance on audit, testing or governance |
| inogic.com "Automating Training Request Approvals Using AI" (April 2026) | 1,200 | simple Dataverse example | AI-only approval with no human stage; no limits, ALM, credits or responsible AI |

**Gaps this article fills:** No ranking page combines the build, the limits and the governance view. This article adds a decision table for when AI may decide, an instruction template that avoids "Analysis failed", a manager lookup step, an audit design, a rebuild plan for test and production because ALM is not supported, a cost note, a test matrix and two worked examples. Collecting missing data with request for information belongs to the previous unit and is only linked.

---

# Copilot Studio AI Approvals: Build Multistage Approvals in Agent Flows

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** In Copilot Studio you build AI approvals with the **Run a multistage approval** action in an agent flow. It chains manual stages (people decide), AI stages (a model returns Approve or Reject with a rationale) and conditions that route between them [1]. As of December 2026 the feature is in preview, has no ALM or sharing support and needs Copilot Credits in the environment for AI stages [1]. Keep a human stage in every path that decides about money, people or legal commitments [1][2].

> **Key takeaways**
> - Multistage approvals exist only in agent flows, under **Human review** > **Run a multistage approval** [1].
> - An AI stage follows your written instructions. Vague or contradictory rules produce "Analysis failed" [1].
> - By default, an AI approval continues to the next stage, an AI rejection ends the approval and an unclear result continues to the next stage [1]. Change these defaults deliberately.
> - Documents for AI stages must be base64-encoded. File attachments aren't supported. The same approver can't sit in two stages [1].
> - ALM isn't supported: after import into another environment you recreate the approval [1]. Plan for it.
> - Microsoft says AI approvals are for routine, well-defined cases, not for hiring, performance reviews, loans or legal matters [2].

> **About this unit:** This is unit 16 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit builds AI-assisted approvals with agent flows. The previous unit shows how agents [pause and ask people for missing input](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-request-for-information/). The next unit compares [agent flows, the Workflows agent and Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/).

## Why classic approval flows break down

A single Power Automate approval works well for a yes or no from one person. Real processes have more: amount limits, categories, a manager, finance, sometimes a document check. Makers nest conditions inside conditions until nobody can maintain the flow. Every claim, including the trivial ones, waits in someone's inbox.

Standard Power Automate approvals already offer several types: "Everyone must approve", "First to respond", custom responses and sequential approvals [5]. What they do not offer is a reviewer that reads the request and the receipt and checks them against a written policy. That is what the AI stage adds.

The two videos of this unit are two edits of one 21-minute episode with the same chapters. They build an expense approval: an AI stage checks the claim, the requester's manager approves, and claims of 150 or more go to an admin. The design is sound. Three points need an update as of December 2026: the feature is still in preview, the file handling has limits the video works around without naming them, and the claim that AI "handles 80%" of cases right away is the speaker's estimate, not a measured figure. Your share depends on your data and your rules.

## How multistage approvals work

Microsoft describes multistage approvals as approvals that "combine human and AI reviews to make approval decisions based on given instructions, documents, and images" [1]. They are available only in agent flows, which can run on their own or as tools of a Copilot Studio agent [1].

### The building blocks

| Block | What it does | Options |
|---|---|---|
| **Manual stage** | A person decides | "First to respond" or "Everyone must approve"; title, assignees and details [1] |
| **AI stage** | A model returns Approve or Reject with a rationale, based on your instructions and inputs | Model picker, instructions, sample inputs, test pane, next step per decision [1] |
| **Condition** | A rule between stages | Approve, reject, route to another stage or skip stages; the left side of a statement must be an input [1] |

### Default routing you should know

Without conditions, an approved stage moves to the next stage and a rejected stage ends the approval [1]. For AI stages the defaults are [1]:

| AI result | Default next step |
|---|---|
| Approve | Continue to the next stage |
| Reject | End the approval as rejected |
| No clear decision | Continue to the next stage |

Read the last row twice. If your AI stage is the last stage, an unclear result continues to the end of the approval. Always place a human stage after an AI stage, or change "Next step based on decision" so unclear results go to a person.

### Where approvers respond

Approvers respond in the Microsoft Teams Approvals app, in Outlook or in the Power Automate portal [1]. The Human in the loop connector's known issues add three practical points: timestamps are shown in UTC, the flow's creator is always shown in the approval details to prevent spoofing, and guest users cannot act on actionable approval emails in Outlook and must use the Power Automate portal [3].

### Where you see the AI decision

The rationale is not hidden. In Power Automate, open **Approvals** > **History**, select the completed approval and read the decision and rationale in the right pane. For a technical view, open **prompt builder activity** (under **Discover all** if needed) and select a run's **Processed time** to see the input and the JSON output [1].

## When AI may decide, and when it must not

Microsoft's own guidance is unusually direct. The Learn article asks you to "exercise care" with "financial transactions, legal decisions, personnel actions, or compliance-critical processes" and to make sure human approval stages are reached "so that humans remain in ultimate control" [1]. The AI approvals FAQ lists intended uses such as expense reimbursements, purchase orders, travel requests, vendor onboarding, invoices, document reviews and time-off requests [2]. It says AI approvals weren't designed for high-stakes decisions affecting health, safety, finances or legal status, legal or disciplinary matters, subjective criteria, or uses such as performance reviews, hiring or customer eligibility [2].

Use this decision table:

| Process | AI stage role | Human stage |
|---|---|---|
| Expense claim under a low threshold, clear policy | May approve or reject with reason | Manager for rejections the employee disputes, and for all claims above the threshold |
| Purchase order | Pre-check: budget code, supplier, quote attached | Budget owner always |
| Invoice matching | Check amount, PO and supplier against the data | AP clerk for every mismatch |
| Time off | Check balance and blackout dates | Manager always |
| Hiring, promotion, performance | None | People only [2] |
| Loans, insurance claims, customer eligibility | None as a decision maker | People only [2] |

The rule for this course: an AI stage may reject with a clear reason or prepare a recommendation for a person. It should not be the final approver where money, people or legal commitments are at stake.

The FAQ also lists the limits of the model itself. AI approvals "can't ask clarifying questions", do not adapt from past approvals and "can only work with data explicitly provided as input" [2]. If information is missing, collect it first with the [request for information action](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-request-for-information/) from the previous unit.

## Build an expense approval step by step

This build follows the video's scenario and the documented setup path [1]. Adapt the thresholds to your policy.

### Before you start

- An environment with Copilot Credits available for AI stages. Without enough credits, "the approval stalls and doesn't proceed" [1].
- A Dataverse table "Expense Claims" with amount, category, purchase date, description, a receipt file column, requester and status.
- A written expense policy with exact numbers.
- Test claims: at least the five listed in the test matrix below.

### Steps

1. **Create the agent flow.** In Copilot Studio, create a new agent flow. Use the Dataverse trigger "when a row is added" for the Expense Claims table, or **When an agent calls the flow** if an agent collects the claim.
2. **Get the receipt content.** Add a step that downloads the file from the receipt column. AI stage file inputs must be base64-encoded. If the connector output is not base64, apply the Power Fx `string()` function to the file [1]. This is the "Dataverse file trigger fix" in the videos: the file must exist and be downloaded before the approval starts.
3. **Look up the manager.** Add the Office 365 Users action that gets the requester's manager and keep the email for later. The videos use this connector for the same purpose.
4. **Add the approval.** Select **+** between nodes > **Add an action** > **Run a multistage approval** in the **Human review** section, then **Set up the approval** [1]. If the button does not appear, Microsoft's lab suggests saving the flow as a draft and refreshing the browser [7].
5. **Define inputs.** In any field type **/**, choose `String`, `Number` or `Boolean` and name the input: `Amount`, `Category`, `PurchaseDate`, `SubmittedOn`, `Description` [1]. You map flow values to these inputs after you save and close the dialog [1].
6. **Create the AI stage.** Select **+** above a stage > **AI stage**. Name it "Policy check". Write the instructions (template below). Insert the inputs with **/** or **Add content**. Upload sample inputs, choose a model, select **Test** and read the result and rationale in the **Approval decision** pane [1].
7. **Set the AI routing.** Under **Next step based on decision**, keep "Reject ends the approval" if your policy allows automatic rejection with a reason. Set "No clear decision" to go to the manager stage.
8. **Add the manager stage.** Select **Create** > **Manual stage**, type "First to respond", title "Manager approval", **Assigned to** the manager email from step 3 [1].
9. **Add the condition.** Between the manager stage and the next stage, add a **Condition**: if `Amount` is greater than or equal to 150, continue to the admin stage; otherwise approve [1].
10. **Add the admin stage.** A second manual stage for finance or an admin. Use a different person than the manager. The same approver can't be assigned to different stages, and doing so makes the flow fail [1].
11. **Map the inputs.** Close the dialog and map the Dataverse columns and the receipt content to the approval inputs.
12. **Write the outcome back.** After the approval action, update the claim row with the outcome, the AI rationale and the approvers. Send the requester a message.
13. **Test, then publish.** Run the test matrix. Then publish.

### An instruction template for the AI stage

The Learn article lists rules for good instructions: specify either approval or rejection criteria, not both in one rule; use exact thresholds; name the inputs; avoid relative times such as "this month"; define what to do with missing information; use numbered lists for multi-part criteria; include the relevant policy [1]. A template that follows them:

```text
You review an expense claim against the travel and expense policy.
Inputs: Amount (number, EUR), Category (text), PurchaseDate (date),
SubmittedOn (date), Description (text), Receipt (image or PDF).

Reject the claim if any of these rules fails:
1. Category is not one of: Travel, Meals, Training, Office supplies.
2. PurchaseDate is more than 60 days before SubmittedOn.
3. The total on Receipt differs from Amount by more than 1.00.
4. Receipt is missing, unreadable or shows a different date than PurchaseDate.

If all four rules pass, approve.
If you cannot read the receipt, reject and say "Receipt unreadable".
In the rationale, list every rule that failed by its number.
```

Why this works: there is only rejection logic, so no claim can match an approve rule and a reject rule at the same time. Microsoft's own example of "Analysis failed" is exactly that overlap: approve under $500, reject over $300, and a $400 claim matches both [1].

### Model choice

The Learn article recommends stronger models where possible, for example o3 over GPT-4.1 [1]. The FAQ, last updated in August 2025, says GPT-4.1 suits most approval scenarios and o3 handles complex logic better but is slower [2]. It also mentions models from "Azure AI Foundry", which Microsoft now calls Microsoft Foundry. The model picker in your tenant is the current list. Test both on your sample claims and pick the cheapest model that gets every test case right.

## Design for audit and accountability

The videos rely on Dataverse activity logs. You get more if you design the record yourself:

| Column on the claim row | Source |
|---|---|
| Approval outcome | Output of the approval action |
| AI decision and rationale | Approvals history or prompt builder activity [1] |
| Stage approvers and response times | Output of the approval action |
| Policy version | A text column you set in the flow, for example "T&E policy 2026-10" |
| Flow run ID | Workflow run context |

The policy version matters. AI approvals "don't change behavior unless you update the prompt" [2]. When you change the instructions, raise the version. An auditor can then see which rules applied to which claim.

Approvals data is stored in Dataverse. For standard approvals, Microsoft notes that the first use in a non-default environment provisions a Dataverse database, which needs an admin role for the user who runs the first approval flow, and that users outside the environment get the "Approvals User" role so their responses are saved [5]. For multistage approvals, the Learn page warns that a responder from a different environment may make the approval fail; add that user to the environment in the Power Platform admin center [1].

## Known limits and how to work around them

All limits below are from the Learn article as of its June 30, 2026 update, unless another source is named.

| Limit | Workaround |
|---|---|
| Preview; "Preview features aren't meant for production use" [1] | Start with low-risk processes. Keep a fallback: a standard approval flow you can switch to. |
| Only base64 file content for AI stages [1] | Download the file first; use `string()` where needed. |
| File attachments aren't supported [1] | Pass content as an AI input; store the file on the record and link it in the stage details. Microsoft's lab suggests a Parse JSON step as a workaround [7]. |
| Same approver can't be in two stages [1] | Use deputies. Check the manager lookup: if the requester's manager is also the admin, route to a deputy. |
| Responders from another environment may cause failures [1] | Add approvers to the environment. |
| ALM isn't supported; imported flows must recreate the approval [1] | Keep a rebuild script (below). |
| Sharing isn't supported; a recipient must recreate the approval [1] | One owner per flow; document stages and instructions. |
| AI stage stalls without credits [1] | Monitor capacity; alert before you run out. |
| Throttling: 50 create requests per flow per 60 seconds [3] | Batch imports of old claims need pacing. |
| Pending steps in cloud flows time out after 30 days [6] | Not documented for agent flows; assume it and add reminders. |

### The ALM gap in practice

Your other agent flows move between environments in solutions [4]. The multistage approval does not [1]. Treat it like a manual deployment step:

1. Keep the approval definition in a text file in your repository: stages, types, assignee expressions, condition rules, AI instructions, model and routing settings.
2. Deploy the solution to test or production as usual.
3. Open the flow in the target environment, recreate the approval from the file and map the inputs.
4. Run a short smoke test with two claims.
5. Record who rebuilt it and when.

The [ALM unit](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/) covers pipelines for the rest of the solution. Recheck this limit with every release, because preview limits change.

## What AI approvals cost

As of December 2026, the Learn article says only that AI stages need Copilot Credits assigned to the environment [1]. The billing rates page does not list approvals as a separate item [8]. What is clear:

- Every action an agent flow executes consumes capacity, billed at 13 Copilot Credits per 100 agent flow actions [4][8].
- Text and generative AI tools are billed per response or per 1,000 tokens, depending on the tier (basic, standard, premium) [8]. Which tier an AI stage uses is not stated, so measure it.
- Runs started autonomously, for example by a Dataverse trigger, consume credits even if your users have Microsoft 365 Copilot licenses. Only runs started through **When an agent calls the flow** while a licensed user is interacting with the agent show no charge [8].
- Test runs in the designer don't consume agent flow capacity [4].

Run a pilot of 50 claims, then read the consumption in the Power Platform admin center under **Licensing** > **Copilot Studio** [4]. Unit 17 compares agent flow costs with [Power Automate licensing](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/).

## Test matrix

Microsoft recommends testing with realistic data, diverse historical cases and edge cases before deployment [1][2]. Use at least these cases:

| # | Case | Expected AI result | Expected path |
|---|---|---|---|
| 1 | Clean claim, 80 | Approve | Manager, then end |
| 2 | Amount differs from receipt | Reject, rule 3 | End, requester informed |
| 3 | Purchase 75 days ago | Reject, rule 2 | End |
| 4 | Unreadable photo | Reject, "Receipt unreadable" | End, requester asked to resubmit |
| 5 | Exactly 150 | Approve | Manager, then admin |
| 6 | Category "Gifts" | Reject, rule 1 | End |
| 7 | Requester's manager is the admin | Approve | Deputy routing, no failure |
| 8 | Environment without credits | None | Stall detected by your monitoring [1] |

Run each case twice. If the same input gives different results, tighten the instructions. The FAQ recommends low temperature for consistent output and says the defaults are already tuned for reliability [2].

## Worked example 1: purchase requests with AI pre-check

**Situation:** A company with 600 employees processes 300 purchase requests a month. Budget owners complain that half of the requests lack a quote or use the wrong cost center.

**Design:**

1. The requester submits the request through a Copilot Studio agent that calls an agent flow.
2. The flow responds to the agent first ("Request PR-1042 received") and then starts the approval, because agent flows that take longer than about two minutes to reply can fail the conversation [7].
3. **AI stage "Completeness check":** reject if no quote is attached as input, if the quote total differs from the request, or if the cost center is not in the list. Rationale lists the failed rules.
4. **Condition:** below 1,000, go to the budget owner; at 1,000 or more, go to the budget owner and then the procurement lead.
5. **Manual stages:** budget owner ("First to respond" with one person), procurement lead.
6. **Outcome:** written to the request row, requester notified.

**Result to expect:** the AI stage does not approve anything on its own. It filters incomplete requests before they reach a person. The budget owner still decides every purchase. That keeps the process inside Microsoft's guidance for financial decisions [1].

## Worked example 2: time-off requests with a policy check

**Situation:** A plant with shift workers receives 900 time-off requests a month. Managers spend time checking balances and blackout periods.

**Design:**

1. Trigger on a new row in a "Leave requests" table.
2. Look up the balance from the HR system with a connector and the blackout calendar from a Dataverse table. Pass both as inputs, because the AI stage can only use data provided as input [2].
3. **AI stage "Policy check":** reject if days requested exceed the balance or overlap a blackout date. Rationale names the rule.
4. **Manual stage:** the shift manager approves every request that passed.
5. If the AI rejects, the employee gets the reason and can resubmit or ask the manager directly.

**Why the manager stays:** time off is a personnel matter. The AI saves the manager the arithmetic. It does not make the decision [2].

## Common mistakes

1. **AI as the last stage.** "No clear decision" continues by default [1]. Put a person after it.
2. **Approve and reject rules in the same instructions.** Overlaps produce "Analysis failed" [1].
3. **Relative dates.** "Within this month" changes meaning. Use "within 60 days of SubmittedOn" [1].
4. **Same person in two stages.** The flow fails [1]. Watch for small teams where the manager is also the admin.
5. **Passing a file reference instead of content.** AI stages need base64 content [1].
6. **Forgetting the rebuild.** The approval does not travel with the solution [1].
7. **No credit monitoring.** The approval silently stalls [1].
8. **Trusting the demo numbers.** "80% automatic" is an estimate from the video. Measure your own rate in the pilot.

## Limits and licensing (as of December 2026)

- **Status:** preview in agent flows [1]; the connector action is labeled "Run a multistage approval (preview)" [3]. Announced in May 2025 [9].
- **Licensing:** agent flows need no Power Automate license and are billed in Copilot Studio by use [4]. AI stages need Copilot Credits in the environment [1].
- **Stages:** manual (first to respond, everyone must approve), AI, conditions [1].
- **Responding:** Teams Approvals app, Outlook, Power Automate portal [1]; guests use the portal [3].
- **Files:** base64 only for AI stages; no attachments [1].
- **ALM and sharing:** not supported [1].
- **Throttling:** 50 create requests per flow per 60 seconds [3].
- **Data:** customer data isn't used to train foundation models; images of people are face-blurred before analysis [2].

## FAQ

### How do I add an AI approval in Copilot Studio?

Open an agent flow, select **+** > **Add an action** > **Run a multistage approval** under **Human review**, then **Set up the approval** and add an **AI stage** with instructions [1].

### Are multistage approvals in Copilot Studio generally available?

Not as of December 2026. The Learn article and the connector reference both mark them as preview [1][3].

### Can AI approve requests without a human?

Technically yes. Microsoft advises that human stages are reached for financial, legal, personnel and compliance-critical decisions [1], and says AI approvals weren't designed for hiring, performance reviews or legal matters [2].

### Why does my AI stage return "Analysis failed"?

Usually because instructions contradict each other, are off-topic or lack information [1]. Use only rejection rules or only approval rules, with exact numbers.

### Can I move a multistage approval to production with a solution?

No. ALM isn't supported. After import, recreate the approval in the target environment [1].

### Do approvers need a license to answer?

The multistage article does not list an approver license. They respond in Teams, Outlook or the Power Automate portal [1]. For standard Power Automate approvals, approvers need a Power Automate license or an Office 365 or Dynamics 365 license with Power Automate capabilities [5]. Check your plan.

### How are AI approvals billed?

AI stages need Copilot Credits [1]. Flow actions cost 13 credits per 100 actions [8]. The AI stage's own rate is not listed separately, so measure it in a pilot.

## Conclusion and next steps

AI approvals in Copilot Studio solve a real problem: people stop checking arithmetic and policy rules by hand and spend their time on the cases that need judgment. The feature is still in preview and has hard edges: base64 files, no attachments, no ALM, no repeated approvers and a stall when credits run out. Design around them and keep a person at the end of every path that matters.

Next steps:

1. Pick a routine, well-defined process from Microsoft's intended-use list [2].
2. Write the policy as numbered rejection rules with exact thresholds.
3. Build the flow with an AI stage, a human stage after it and a condition for the higher amounts.
4. Run the test matrix and a 50-case pilot, then read the credit consumption.
5. Write the rebuild file for test and production.
6. Continue with the next unit, [agent flows or Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/), to decide where these flows should live.

Find all units on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/). Related on m365.fm: [multistage approvals](https://www.m365.fm/entity/multistage-approvals/), [Microsoft Teams Approvals](https://www.m365.fm/entity/teams-approvals/), [human in the loop](https://www.m365.fm/entity/human-in-the-loop/) and our post [AI-driven multi-stage approvals](https://www.m365.fm/community/u/mirko-p/blog/speed-up-your-business-the-power-of-ai-driven-multi-stage-approvals/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He writes about Copilot Studio, Power Platform and the governance that keeps automation trustworthy.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked today. Dates are the "last updated" dates shown on the pages.

1. Multistage and AI approvals in agent flows (preview) (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals (S)
2. FAQ for AI approvals (last updated August 2, 2025). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/faqs-ai-approvals (S)
3. Human in the loop (connector reference). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/advancedapprovals/ (S)
4. Agent flows overview (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
5. Get started with approvals (last updated April 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/get-started-approvals (S)
6. Known issues and limits (training module "Approvals in Power Automate"). Microsoft Learn. https://learn.microsoft.com/en-us/learn/modules/approvals-power-automate/5-issues-limits (S)
7. Expense Claims Agent with Approvals (Human-in-the-Loop) (updated December 2, 2026). Microsoft Copilot Agents Labs. https://microsoft.github.io/mcs-labs/labs/human-in-the-loop (S)
8. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
9. Onuorah, D.: Build advanced approvals in agent flows (May 8, 2025). Microsoft Copilot Blog. https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/build-advanced-approvals-in-agent-flows/ (S)
10. Automating Training Request Approvals Using AI in Microsoft Copilot Studio (April 2026). Inogic. https://www.inogic.com/blog/2026/04/automating-training-request-approvals-using-ai-in-microsoft-copilot-studio/ (S; competitor analysis only)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 16 "Approvals with agents". Videos 79Uf3D_6VRw and 9H9xQX_pGQE are two edits of one 21-minute episode (same chapters); the text says so. Flagged in the text: preview status, file handling (base64, no attachments) behind the "Dataverse file trigger" chapter, and the speaker's "AI handles 80%" estimate.
- Boundary to unit 15: RFI only linked. Boundary to unit 17: cost kept to approval points. Boundary to unit 19: only the approval-specific ALM gap.
- The FAQ [2] dates from August 2025; its model list (GPT-4.1 mini, GPT-4o, GPT-4.1, o3) and "Azure AI Foundry" wording are outdated or may be; the text points to the model picker and notes the Microsoft Foundry rename.
- Inferences: AI stage billing tier not documented [1][8]; the 30-day timeout is documented for cloud flows [6], assumed for agent flows; approver license documented only for standard approvals [5].
- The 150 threshold comes from the videos; Microsoft's lab uses 300 [7] and the Learn example 5,000 [1]. Worked examples are illustrative.
- Internal links verified in repo data: course page (3x), units 15 (2x), 17 (3x), 19; entities multistage-approvals, teams-approvals, human-in-the-loop, mirko-peters (data/entities.json); blog speed-up-your-business-the-power-of-ai-driven-multi-stage-approvals (data/sidebar_related.json).

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 16 section of `copilot-studio-guide.md`, the English video summaries of 79Uf3D_6VRw and 9H9xQX_pGQE and the German transcript of 79Uf3D_6VRw.
- Re-verified today: [1] preview, setup path, stage types, routing defaults, instruction tips, "Analysis failed", responsible AI wording, all limitations, credits stall. New today: [2] intended and unsupported uses, model limits, data handling; [3] preview labels, throttling, guest and UTC issues; [4] billing and conversion; [5] standard approval types and storage; [6] 30-day rule; [7] lab tips (2 minutes, Parse JSON, draft refresh); [8] rates and licensed-user footnote; [9] announcement.
- Word count (`wc -w`, H1 to end of conclusion): 4,087. Parsed with `site_pillars.parse_file` (one H1, sources found).
- No exam codes, no em dashes, no YouTube links.
- Open: GA date for multistage approvals; AI stage billing tier; approver license for multistage approvals.

### Round A: fact check 2026-12-04

- Reopened sources [1] to [9] (WebFetch). Confirmed: preview label, definition quote, agent flows only, setup path, stage types, condition rule, default and AI routing, response channels, rationale locations, input types, base64 and Power Fx string function, attachment, same-approver, cross-environment, ALM and sharing limits, credit stall, o3 over GPT-4.1, instruction tips, "Analysis failed" example, responsible AI wording [1]; intended and excluded uses, model list, temperature, data handling, face blurring [2]; connector preview labels, throttling, known issues [3]; capacity and test runs [4]; approval types and approver licenses [5]; 30-day rule [6]; lab tips (2 minutes, Parse JSON, draft refresh, threshold 300) [7]; rates and licensed-user footnote, no approval line item [8]; public preview announcement May 8, 2025 [9].
- Search for a GA announcement found none; preview kept.
- Corrections: two FAQ quotes [2] did not match the page and are now quoted or paraphrased exactly; standard approvals provision a Dataverse database (first runner needs an admin role), not an "approvals solution" [5].
- Word count (`wc -w`, H1 to end of conclusion): 4,093.

### Round B: critic/SEO/expert 2026-12-04

- SEO: meta title 51 and description 149 characters; keyword in H1, short answer and H2s; FAQ 7 questions; course page 2x; previous (unit 15) and next (unit 17) links correct; entity and blog links present in repo data.
- Expert pass: checked the base64 wording on [1] today (Learn itself says "the string function from Power Fx"; kept). No content changes needed; no repetition of unit 15 beyond short links and shared limits.
- Word count (`wc -w`, H1 to end of conclusion): 4,094.
