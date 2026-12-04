# SEO metadata

| Field | Value |
|---|---|
| Meta title | Agent Flow Licensing: How Copilot Studio Bills Flows (52 characters) |
| Meta description | How agent flows are billed in Copilot Credits vs Power Automate licenses: what counts as an action, exemptions, enforcement and usage reports via API. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-agent-flow-licensing/` |
| Main keyword | agent flow licensing |
| Search intent | Informational and how-to for developers: "How exactly is an agent flow billed, how does that differ from a Power Automate cloud flow, how do my design choices change the bill, and how do I measure it with code?" Audience: pro developers and architects who build flows and must explain or control their cost |
| Secondary keywords | Copilot Studio agent flow billing, agent flow actions Copilot Credits, 13 Copilot Credits per 100 actions, agent flow enforcement, Microsoft 365 Copilot agent flow no charge, Copilot Credit usage report API, pac copilot-studio generate-licensing-report, Power Automate Process license vs agent flow, convert cloud flow to agent flow |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4409 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot Studio agent flow licensing Copilot Credits vs Power Automate cost per action". The first page has the Microsoft Learn billing rates page in several locales, the Copilot Studio licensing guidance on microsoft.com, the June 2025 licensing guide PDF, the AI Builder message management page, Microsoft Q&A threads about credit consumption, a Tech Community discussion and the Agent Academy "Understanding licensing" mission.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: Copilot Credits billing rates and management | 3,500 | official rate table, exemptions, enforcement | written for admins; no design impact, no code |
| microsoft.com licensing guidance, licensing guide PDF | 2,000 to 10,000 | prices, packs, pre-purchase plans | agent flows are one line; PDF is from 2025 |
| Microsoft Q&A and Tech Community threads | 300 to 1,000 | real confusion points | partial answers, often outdated "messages" wording |
| Agent Academy mission | 1,500 | friendly overview | no numbers for flows, no Power Automate comparison |

**Gaps this article fills:** No page explains agent flow billing from the code that generates it. This article adds the action counting rules applied to agent flows (loops, triggers, failed polling, retries), three design refactors with credit math, the difference between agent flow enforcement and agent enforcement, how the Power Platform request limits and the 250,000-request Copilot Studio allowance fit in, and a working path to pull consumption data with the Power Platform API or `pac copilot-studio`. The maker-level break-even comparison belongs to the sister course and isn't repeated.

---

# Agent Flow Licensing: How Copilot Studio Bills Agent Flows Compared With Power Automate

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Agent flows don't need a Power Automate license. They are billed in Copilot Credits through Copilot Studio: 13 credits per 100 executed actions, and every trigger execution counts as one action, including polling checks that don't start a run [1][3]. Runs started through **When an agent calls the flow** by a user with a Microsoft 365 Copilot license are not charged; other triggers and autonomous runs are [1]. Power Automate cloud flows use user or per-flow licenses and Power Platform request limits instead [10][11]. As of December 2026, a credit costs $0.01 on pay-as-you-go or $0.008 in a fully used $200 pack of 25,000 [8][9].

> **Key takeaways**
> - Rate as of December 2026: 13 Copilot Credits per 100 agent flow actions. AI tools inside the flow, such as prompts, are billed on their own rows [1].
> - Each trigger execution bills as one action, "including failed polling-trigger evaluations that don't start a flow run" [1].
> - Test runs from the agent test chat or the flow designer don't consume capacity [1].
> - When an environment has no credits, new agent flow runs are blocked while the agent itself keeps working. An agent's monthly limit doesn't stop the flows it calls [1][4].
> - Agent flows don't count against Power Platform request limits [10].
> - You can download consumption data with the Power Platform API, `pac copilot-studio` or the Power Platform for Admins V2 connector. All three are in preview and need a delegated admin user [5][6].

> **About this unit:** This is unit 16 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to [build agent flows with human review](https://www.m365.fm/learn/course/power-platform-developer-advanced/build-agent-flows-copilot-studio/). This unit explains how those flows are billed. The next unit connects [an MCP server to Copilot Studio with a custom connector](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/).

## What the video gets right, and what changed

The video in this unit contrasts the "license anchor" of Power Automate cloud flows (per-user plans, premium connectors that lift everyone to Premium, API limits, separate AI Builder credits) with consumption billing for agent flows. It shows how to convert a cloud flow and warns that conversion is one way. It calculates roughly 39 cents for a run of 300 actions.

The core math still works: 300 actions are 39 credits, which is $0.39 at the pay-as-you-go rate [1][9]. Four statements need an update as of December 2026:

- The video says agent flows bill per "message". The unit is now the **Copilot Credit** [1][8].
- "13 cents per 100 actions" is true only at pay-as-you-go. In a fully used capacity pack, 13 credits cost about 10.4 cents [8].
- The video says AI Builder features are included in the same consumption. The rate table bills AI tools separately: for example, standard text and generative AI tools cost 15 credits per 10 responses, and content processing costs 8 credits per page [1]. They aren't part of the 13 credits per 100 actions.
- The video quotes Premium licenses at "15 to 40 dollars". Power Automate Premium lists at $15 per user per month, paid yearly [13].

## Agent flow licensing in one table

| | Agent flow | Power Automate cloud flow |
|---|---|---|
| Where you build and manage it | Copilot Studio [2] | Power Automate [3] |
| License for the maker | None for the flow; it is billed through Copilot Studio [3] | Power Automate Premium for premium connectors [11] |
| Unit of billing | Copilot Credits: 13 per 100 actions [1] | User license, Process license, or pay-as-you-go per run [9][11] |
| Premium connectors | Included; agent flows are premium flows [3] | Need Premium or a Process license [11] |
| Daily limits | Not subject to Power Platform request limits [10] | 40,000 actions per Premium user per day, 250,000 per Process license [11] |
| Who pays when an agent calls it | Free for Microsoft 365 Copilot users via the agent trigger; otherwise credits [1] | Power Automate licensing; up to 250,000 requests per tenant per day for agent-triggered cloud flows with a Copilot Studio pack [10] |
| When capacity runs out | New runs are blocked [1] | Overage can be throttled [10] |
| Test runs | Free [1] | Count like any run |
| List price, as of December 2026 | $0.01 per credit pay-as-you-go; $200 per 25,000-credit pack per month [8][9] | Premium $15 per user per month; Process $150 per bot per month; pay-as-you-go $0.60 per premium cloud flow run [9][13] |

Microsoft says its web prices are "for marketing purposes only" and may differ by agreement [13].

## What counts as an action

The billing rate table says agent flow actions are charged "per 100 actions" and that each trigger execution counts as one action [1]. It doesn't spell out how loops, scopes or retries count. Two other Microsoft pages fill the gap:

- The express mode page for agent flows says "Loops count one action per iteration" [14].
- The Power Automate licensing FAQ defines action counting for cloud flows: every trigger and action counts, including built-in actions like Initialize variable, Compose and Scope. Failed actions count, skipped actions don't. A loop counts once plus once per iteration for each action inside it. Retries and pagination requests count too [12].

We apply the Power Automate rules to agent flows. That reading matches the express mode note and the trigger rule, but Microsoft doesn't state it on the billing page, so check it against your own usage report before you rely on it.

A worked count with those rules:

| Flow element | Executions per run |
|---|---|
| Trigger (When an agent calls the flow) | 1 |
| Initialize variable × 3 | 3 |
| List rows (Dataverse), one page | 1 |
| Apply to each over 40 rows | 1 |
| Inside the loop: Condition + Update a row | 2 × 40 = 80 |
| Respond to the agent | 1 |
| **Total** | **87 actions = 11.31 credits** |

At pay-as-you-go, that run costs about 11 cents. Called 2,000 times a month by users without a Microsoft 365 Copilot license, it costs 22,620 credits, plus the agent's own charge for calling the tool (see below). That is close to one full capacity pack.

The loop is 93% of the cost. This is the main lesson of agent flow licensing for developers: the bill follows your loop design.

## When an agent flow is free, and when it isn't

The rate table has a "No charge" column for users with a Microsoft 365 Copilot license. For agent flows, the exemption is narrow [1]:

- It applies only to runs triggered through **When an agent calls the flow** "while a user who is authenticated with a Microsoft 365 Copilot license is interacting with the agent".
- It doesn't apply when the agent runs autonomously, "for example after an event trigger or a Power Automate flow starts it". Those runs are charged at the standard rate even if all users have Copilot licenses.
- Agent flows with any other trigger (schedule, Dataverse, SharePoint, Outlook) are always charged, "including calls to agents".
- It doesn't apply to agents powered by the Microsoft Copilot harness.
- Exempt runs "aren't charged and aren't subject to enforcement."

On top of the flow actions, the agent pays for calling the flow. A run from a topic adds one classic answer (1 credit). A run through generative orchestration adds one autonomous action [2]; the rate table lists an agent action at 5 credits [1]. For a Microsoft 365 Copilot user, those agent charges are also "No charge" [1].

### Architecture decisions that move runs between free and charged

| Design | Who pays for the flow actions |
|---|---|
| Licensed user chats with the agent, agent calls the flow with the agent trigger | Nobody [1] |
| Same flow, but the user has no Microsoft 365 Copilot license | Credits [1] |
| The flow starts from a Dataverse trigger after the agent wrote a row | Credits, always [1] |
| A scheduled flow calls the agent | Credits for every action, including the agent call [1] |
| The agent-called flow responds, then waits days for an approval | Credits for the flow's actions after the response too, unless the run was exempt; the billing page doesn't split a run [1] |

The last row is our reading. The exemption applies to the run, and the page gives no rule for actions after **Respond to the agent**. Check the billed and non-billed credit columns in the usage report (see below) for a test run before you base a design on it.

The Dataverse trigger row hides a common trap. The "respond early, review later" pattern from [unit 15](https://www.m365.fm/learn/course/power-platform-developer-advanced/build-agent-flows-copilot-studio/) often uses a second flow started by a Dataverse trigger. That second flow is always billed, because its trigger isn't the agent trigger. If most of your users have Microsoft 365 Copilot, keep the follow-up work in the agent-called run instead, and keep the response fast.

## Polling triggers cost money even when nothing happens

"Each agent-flow trigger execution is billed at the same rate as one agent flow action, including failed polling-trigger evaluations that don't start a flow run" [1]. A failed evaluation is a check that finds nothing to do.

Example: a flow checks a mailbox or a list every 5 minutes. That is 288 checks a day and 8,640 in 30 days. At 13 credits per 100, the checks alone cost about 1,123 credits a month, about $11 at pay-as-you-go, before the flow does any work. Ten such flows in an environment cost more than $100 a month for waiting.

How to reduce it:

- Prefer event-based triggers that push to the flow, such as Dataverse row events, over triggers that poll.
- Use the longest polling interval the process accepts.
- Use trigger conditions so the flow doesn't start a run for items it would skip anyway. The trigger execution still counts, but the run's actions don't.
- Consolidate: one flow that checks once and routes to child flows is cheaper than five flows that each poll.

## Design refactors with credit math

All numbers use the counting rules above and pay-as-you-go at $0.01 per credit [1][9]. They are illustrations, not quotes.

### Refactor 1: replace a row-by-row loop

A nightly agent flow updates 500 Dataverse rows. Each iteration has Get row, Condition, Update row.

- Before: 1 trigger + 1 list + 1 loop + 3 × 500 = 1,503 actions per run. 30 runs: 45,090 actions = 5,862 credits, about $59 a month.
- After: filter in the List rows query so the loop only sees rows that need a change (say 60), and drop Get row because the list already returns the columns: 1 + 1 + 1 + 2 × 60 = 123 actions. 30 runs: 3,690 actions = 480 credits, about $5 a month.

If you need true bulk updates, move the work into one call: a Dataverse custom API or an Azure Function that uses `UpdateMultiple`. The flow then has a handful of actions per run. [Unit 4](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/) covers bulk messages and [unit 10](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/) covers Azure Functions.

### Refactor 2: Select and Filter array instead of Append to array

Building an array with Apply to each plus Append to array variable costs one action per item plus the loop itself. A **Select** action maps the whole array in one action, and **Filter array** filters it in one. For 200 items, that is 201 actions against 2. In a flow that runs 1,000 times a month, the difference is about 26,000 credits against 260. Every extra action inside the loop, such as a Condition or Compose, adds another 200 per run.

### Refactor 3: retries and pagination

Retries and extra pagination requests count as action executions under the Power Automate rules [12]. Set a retry policy on purpose: for an idempotent call, a fixed retry count with exponential backoff; for a call that will fail again anyway, no retry and a clear error. Turn on pagination only with a threshold you need.

### What doesn't reduce the bill

Express mode makes agent flows faster, but it has "no added cost" and doesn't lower it either: "You're still billed for the number of actions used under Copilot Studio metering" [14]. Concurrency settings change speed, not the action count.

## Enforcement: what your users see when credits run out

There are two separate enforcement mechanisms. Developers should design for both [1][4].

**Agent flow enforcement.** When an environment has no Copilot Credits available, new agent flow runs are blocked. An environment has credits when it has allocated prepaid credits left, can draw from unallocated tenant capacity, or is linked to a pay-as-you-go plan that includes Copilot Studio. What happens [1]:

- New agent flow runs can't start; trigger attempts are rejected.
- Runs already in progress finish normally.
- The agent stays available for answers and actions that don't use the flow.
- Flow authors see a design-time warning in the designer.
- Enforcement resets monthly when prepaid credits renew.

**Agent enforcement.** For prepaid tenants, enforcement starts at 125% of prepaid capacity. Then the environment's agents are blocked and users see "This agent is currently unavailable. It has reached its usage limit." Environments that bill overage to pay-as-you-go are not blocked [1].

Two details catch developers:

- The monthly limit you set for an agent in the admin center (**Licensing** > **Copilot Studio** > **Manage Agents**) "doesn't stop the agent flows that the agent calls". Flows are checked for capacity separately [1][4].
- Power Automate cloud flows "aren't subject to Copilot Studio enforcement or billing" [1].

Design consequence: an agent can keep talking while its tool fails. Handle a failed tool call in the agent instructions or topic ("If the submission tool isn't available, tell the user to try later and give the support link"), and alert on blocked runs. Microsoft recommends pay-as-you-go billing to avoid interruption [2].

## Read consumption with code

The admin center shows consumption under **Licensing** > **Copilot Studio** > **Environments**: select an environment and look for the **Agent flow actions** line in the **Copilot credit consumption details** grid [1][4]. The grid offers daily detail for the current and last two months and monthly data for 12 months [4]. That is fine for a look, not for a FinOps process. For automation, use the usage reports API.

### The usage reports API (preview)

The API returns "the same Copilot Credit entitlement and consumption data available in the Power Platform admin center" and lets you keep history "beyond the 30-day reporting window" [5]. As of December 2026 it is in public preview, sovereign clouds aren't supported, and it accepts delegated user tokens only. Service principal tokens aren't supported. The user needs Global Administrator, Power Platform Administrator or Dynamics 365 Administrator [5].

Two reports exist [5]:

| Report | Use it for | Credit columns |
|---|---|---|
| `FeatureDetailsPerResource` | Consumption by agent or resource, environment, product and feature | `BilledCredits`, `NonBilledCredits` |
| `BillingDetailsPerEnvironment` | Entitlement and consumption by environment and billing policy, prepaid and pay-as-you-go | `CapacityPackCreditsConsumed`, `PayGoConsumedQuantity` |

`FeatureDetailsPerResource` rows carry `EnvironmentName`, `ResourceID`, `ResourceName`, `ResourceType`, `HarnessType`, `Feature`, `Channel`, `LLMModel`, `BilledCredits` and `NonBilledCredits`, among others [5]. `NonBilledCredits` is how you see the Microsoft 365 Copilot exemption at work.

The flow is asynchronous: submit, poll, download [5]. A condensed PowerShell 7 version of Microsoft's sample:

```powershell
$api   = "https://api.powerplatform.com/copilotstudio/licensing/reports"
$token = az account get-access-token --resource "https://api.powerplatform.com" --query accessToken -o tsv
$h     = @{ Authorization = "Bearer $token" }
$body  = @{
  startDate   = (Get-Date).ToUniversalTime().Date.AddDays(-14).ToString("yyyy-MM-dd")
  endDate     = (Get-Date).ToUniversalTime().Date.AddDays(-1).ToString("yyyy-MM-dd")
  granularity = "Daily"
  format      = "json"
} | ConvertTo-Json

# 1. Submit: expect 202 with Location and Retry-After
$r  = Invoke-WebRequest -Method Post -Uri "$api/FeatureDetailsPerResource?api-version=2024-10-01" `
        -Headers $h -ContentType "application/json" -Body $body
$op = "$($r.Headers['Location'])"
Start-Sleep -Seconds ([int]"$($r.Headers['Retry-After'])")

# 2. Poll: HTTP 200 also while status is Running
do {
  $p = Invoke-WebRequest -Uri $op -Headers $h
  $s = ($p.Content | ConvertFrom-Json).status
  if ($s -eq "Running") { Start-Sleep -Seconds ([int]"$($p.Headers['Retry-After'])") }
} while ($s -eq "Running")
if ($s -ne "Succeeded") { throw "Report failed: $s" }

# 3. Download from the Location of the finished operation
$rows = (Invoke-WebRequest -Uri "$($p.Headers['Location'])" -Headers $h).Content | ConvertFrom-Json
$rows | Where-Object { $_.Feature -like "*flow*" } |
  Sort-Object BilledCredits -Descending |
  Select-Object ConsumptionDate, EnvironmentName, ResourceName, Feature, BilledCredits, NonBilledCredits
```

Microsoft's full sample adds what this condensed version leaves out, and you should keep it in production [5]:

- Status values are exactly `Running`, `Succeeded` and `Failed`; HTTP 200 doesn't mean the report is ready.
- The initial `Retry-After` defaults to 300 seconds; always use the value from the latest poll.
- A `429` on submit means service protection is active; wait at least `Retry-After`. Schedule reports daily or weekly instead of on demand.
- On a `401` during polling, renew the token and resume the existing operation URL instead of submitting a new report.
- Credit columns are decimals and required; stop rather than treat a missing value as zero.

The `Feature` filter above is ours. Check the exact feature label for agent flows in your first report and filter on it.

### The same with pac CLI or a scheduled flow

`pac copilot-studio` has three preview commands for the same steps: `generate-licensing-report` (with `--report-name`, `--start-date`, `--end-date` and optional `--granularity`), `get-licensing-report-operation` and `download-licensing-report-file` [6]. Microsoft notes that the pac commands don't expose response headers yet, so its sample polls every 60 seconds [5].

Without code, use the **Power Platform for Admins V2** connector actions **Generate Licensing Report**, **Get Licensing Report Operation Status** and **Download Licensing Report File** in a scheduled cloud flow or Copilot Studio workflow [5]. Microsoft says a single combined action and JSON output for the connector are scheduled to roll out in December 2026 [5]. A Copilot Studio workflow that runs this report consumes Copilot Credits itself [5]; a Power Automate cloud flow with this standard connector needs only a license that includes standard connectors [5].

### Allocate credits with code

Allocations have an API too. Copilot Credits carry the entitlement ID `MCSMessages` and are managed through the `licensing/allocationsV2` operations of the Power Platform API, version `2024-10-01` [7]. The admin center option **Draw from the available capacity in my tenant** maps to the `TenantPool` enforcement rule [7]. If an environment group rule governs that setting, updates are rejected with `TenantPoolLockedByPolicy` [7]. Microsoft ships SDKs for this: `Microsoft.PowerPlatform.Management` on NuGet and `powerplatform-management` on PyPI [7]. A deployment pipeline can use it to give a new project environment a fixed allocation and turn off the tenant pool, so a runaway flow can't drain the whole tenant.

## Power Platform request limits and the agent flow boundary

Developers often mix up two capacity systems. The requests and allocations page draws the line [10]:

- "Agent flows are metered through Microsoft Copilot Studio rather than through Power Platform requests, so the limits in this article don't apply to them."
- If the tenant has one or more Copilot Studio packs, Power Automate cloud flows that a Copilot Studio agent triggers can use up to 250,000 Power Platform requests per tenant per rolling 24 hours. The number doesn't grow with more packs.
- To go beyond that, assign a Process license to the cloud flow (each gives 250,000 requests per 24 hours, stackable up to 10 on one flow, flow must be in a solution) or convert the flow to an agent flow, which moves the workload to Copilot Credits. Conversion can't be undone [10].

Power Automate also counts limits by flow type. Automated and scheduled flows use the owner's limits; instant flows use the invoking user's limits; a service principal owner falls back to the non-licensed limit unless the flow has a Process license [12]. That is why many production cloud flows owned by service principals end up needing a Process license, and why converting them to agent flows can be tempting.

One date matters for the comparison. All organizations are in a transition period in which Premium and seeded license limits apply per cloud flow. Starting April 2027, a phased rollout ends that period for flows that run under user licenses: flows of the same user then share that user's limit across environments, and flows that weren't throttled before can be throttled [10]. Three automated flows of one Premium user at 15,000 actions a day each would then exceed the 40,000 limit [10]. Agent flows are outside this change because they don't use Power Platform requests [10].

## Converting a cloud flow: a developer checklist

Conversion changes the flow's plan to Copilot Studio. It needs Copilot Studio capacity in the environment, the flow must be in a solution, and it is irreversible [2]. Before you convert:

1. Count actions per run from a few real runs, including loop iterations, and multiply by monthly runs.
2. Decide which runs will be free. Only agent-triggered runs by Microsoft 365 Copilot users are [1].
3. Check for desktop flow calls. Agent flows can't call desktop flows [3].
4. Check sharing. Agent flows can't be shared, have co-owners or run-only users in Copilot Studio [3].
5. Make sure the environment has an allocation or pay-as-you-go, or new runs will be blocked [1].
6. Run the usage report after a week and compare the agent flow line with your estimate.

## Common mistakes

1. **Estimating from the happy path.** Failed actions, retries and polling checks are billed too [1][12].
2. **Assuming Microsoft 365 Copilot users make every flow free.** Only agent-triggered, interactive runs are [1].
3. **Leaving AI tools out of the estimate.** Prompts and document processing bill on their own rate rows [1].
4. **Setting an agent monthly limit and believing flows are capped.** They aren't [1][4].
5. **Treating 13 credits as 13 cents.** That holds at pay-as-you-go; a fully used pack is cheaper, unused pack credits don't roll over [8].
6. **Using a service principal for the usage reports API.** It needs a delegated admin user [5].
7. **Converting a high-volume sync.** At millions of actions a month, a Process license is usually cheaper. Compare before the one-way switch [2][11].

## Limits and licensing (as of December 2026)

| Item | Value |
|---|---|
| Agent flow actions | 13 Copilot Credits per 100 actions; trigger executions count as one action [1] |
| Agent call from a topic / orchestration | 1 credit classic answer / agent action at 5 credits [1][2] |
| Microsoft 365 Copilot users | No charge only via **When an agent calls the flow** in an interactive session [1] |
| Test runs | Free and not blocked [1] |
| Capacity pack | $200 per month for 25,000 credits, billed annually; no rollover [8] |
| Pay-as-you-go | $0.01 per credit [8][9] |
| Pre-purchase plan | One year, 5% to 20% discount [8] |
| Agent enforcement | At 125% of prepaid capacity, unless pay-as-you-go [1] |
| Usage reports API | Preview, delegated admin user only [5] |
| Power Automate Premium / Process | $15 per user / $150 per bot per month, paid yearly [13] |

In managed environments, every user who runs a Power Automate cloud flow needs a premium license, while cloud flows triggered in the context of agents are covered by the Copilot Studio standalone license [15]. From February 2027, users without an appropriate license can no longer open apps in managed environments [15]. Unit 14 covers [environment strategy](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/).

## FAQ

### How are agent flows billed in Copilot Studio?

In Copilot Credits: 13 credits per 100 executed actions, with each trigger execution counted as one action [1]. No Power Automate license is needed [3].

### Do agent flows need a Power Automate license?

No. They are billed in Copilot Studio based on usage and aren't included entitlements in Power Automate [3].

### Are agent flows free with Microsoft 365 Copilot?

Only runs started through **When an agent calls the flow** while a Microsoft 365 Copilot licensed user interacts with the agent. Scheduled, event-triggered and autonomous runs are charged [1].

### What happens when Copilot Credits run out?

New agent flow runs are blocked, runs in progress finish, and the agent keeps working for other interactions. With pay-as-you-go linked, overage is billed instead [1].

### How much does an agent flow run cost?

Count executed actions, divide by 100 and multiply by 13 credits. A 300-action run is 39 credits: $0.39 at pay-as-you-go, about $0.31 in a fully used pack [1][8].

### How can I download Copilot Credit usage with code?

Use the Power Platform API licensing reports (`FeatureDetailsPerResource` or `BillingDetailsPerEnvironment`), `pac copilot-studio generate-licensing-report`, or the Power Platform for Admins V2 connector. All are preview and need a delegated admin user [5][6].

### Can I convert an agent flow back to a Power Automate cloud flow?

No. Conversion to an agent flow is one way [2][10].

## Conclusion and next steps

Agent flow licensing is simple on paper and subtle in code. The rate is fixed, but the bill follows your loops, triggers, retries and the identity that starts the run. Licensed users talking to an agent can make a flow free; a Dataverse trigger in the same process makes it billable again. Measure with the usage reports API instead of guessing.

Next steps:

1. Count actions for your three busiest agent flows, including loop iterations and polling checks.
2. Apply the Select, Filter array and bulk API refactors where loops dominate.
3. Schedule a weekly usage report and alert on agent flow rows with high billed credits.
4. Give project environments their own allocation and decide on pay-as-you-go before go-live.

Related units in this course: [building agent flows](https://www.m365.fm/learn/course/power-platform-developer-advanced/build-agent-flows-copilot-studio/), [when to move flows to Logic Apps](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/) for high-volume integration, and [Azure Functions as code glue](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/). The full course is at **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**. For background, see the m365.fm entries on [agent flows](https://www.m365.fm/entity/agent-flows/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), the [Power Automate Process license](https://www.m365.fm/entity/power-automate-process-license/) and the [Power Platform admin center](https://www.m365.fm/entity/power-platform-admin-center/), and the blog posts [Copilot Studio pricing guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-pricing-guide-credits/) and [auditing Copilot Studio billing and capacity](https://www.m365.fm/community/u/mirko-p/blog/audit-copilot-studio-billing-capacity-governance-controls/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. Dates are the "last updated" dates shown on the page. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com/MicrosoftDocs, because WebFetch has an hourly limit; the date is the page's `ms.date` where it has one. Copilot Studio and microsoft.com pages were opened with WebFetch.

1. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
2. Agent flows overview (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
3. Frequently asked questions about agent flows (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-faqs (S)
4. Manage Copilot Credits and capacity for Copilot Studio (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/manage-copilot-studio-messages-capacity (S)
5. Tutorial: Download Copilot Credit usage reports programmatically (preview) (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/programmability-tutorial-download-copilot-credit-usage-reports (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/programmability-tutorial-download-copilot-credit-usage-reports.md)
6. Microsoft Power Platform CLI copilot-studio command group (no date shown). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/copilot-studio (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/developer/cli/reference/copilot-studio.md)
7. Tutorial: Manage Copilot Credits allocations programmatically (ms.date August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/programmability-tutorial-manage-copilot-credit-allocations.md)
8. Microsoft Copilot Studio licensing guidance (capacity pack, pay-as-you-go, pre-purchase plans; no date shown). Microsoft. https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio (S)
9. Pay-as-you-go meters (ms.date October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/pay-as-you-go-meters.md)
10. Requests limits and allocations (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/api-request-limits-allocations.md)
11. Types of Power Automate licenses (ms.date September 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/power-automate-licensing/types.md)
12. Power Automate licensing FAQ (ms.date November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/power-automate-licensing/faqs.md)
13. Power Automate pricing (list prices, paid yearly; no date shown). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing (S)
14. Speed up agent flow execution with express mode (preview) (last updated May 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-flow-express-mode (S)
15. Licensing requirements for managed environments (ms.date August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-licensing (S, Round A, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/managed-environment-licensing.md)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 16 "Agent flow licensing". Video: _eB7FTUh-N4 "Power Automate vs Agent Flows: Licensing and Cost" (English summary and German transcript reviewed).
- Video flags: "messages" is now Copilot Credits [1]; "13 cents per 100 actions" holds only at pay-as-you-go [8][9]; AI Builder features are not inside the 13 credits but billed on AI tools rows [1]; "15 to 40 dollars" for Premium replaced by the $15 list price [13]. The 39-cent example is correct at pay-as-you-go.
- Our readings, not stated by Microsoft: action counting for agent flows follows the Power Automate FAQ rules [12] (supported by the express mode loop note [14]); billing of actions after Respond to the agent in an exempt run; the `Feature -like "*flow*"` filter. All three are flagged in the text with "check your usage report".
- Not from a source: the worked action count, the polling example, the three refactors and their credit math, the conversion checklist and the common mistakes list.
- Boundaries: maker break-even comparison of agent flows vs Power Automate belongs to the sister course (not linked, not live). Building flows is unit 15; environments unit 14; Logic Apps unit 9; Azure Functions unit 10.
- February 2027 license enforcement for apps in managed environments: now sourced from [15] (added in Round A).
- Volatile: all prices, the 13-credit rate, the exemption rules, the usage reports API preview status, the December 2026 connector rollout. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from sources [1] to [14], all opened today ([1] to [4], [8], [13], [14] via WebFetch, the rest via raw.githubusercontent.com/MicrosoftDocs).
- Internal links checked: course page (About box and conclusion), units 15 and 17 (prev/next), units 4, 9, 10, 14 (slug list). Entities agent-flows, copilot-credits, power-automate-process-license, power-platform-admin-center, mirko-peters (data/entities.json). Blog posts copilot-studio-pricing-guide-credits and audit-copilot-studio-billing-capacity-governance-controls (data/sidebar_related.json, blog:mirko-p/...).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4355.

### Round A: fact check 2026-12-04

- Re-opened [1] live (updated November 24, 2026): 13 credits per 100 agent flow actions, agent action 5, classic answer 1, the Microsoft 365 Copilot exemption wording, the polling-trigger sentence, agent flow enforcement and 125% agent enforcement, free test runs all confirmed. Re-opened [5]: preview, delegated user only, `FeatureDetailsPerResource` columns, December 2026 connector rollout.
- The three "our reading" points stay flagged: [1] has no rule for actions after **Respond to the agent** and no counting rule for loops or retries; the `Feature` filter is ours.
- Added [15] (managed environment licensing, same source as the sibling course): cloud flow users in managed environments need premium licenses, agent-context flows are covered by Copilot Studio, and from February 2027 unlicensed users can't open apps there. Replaced the vaguer sentence attributed to [8].

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer; meta title 52 and description 150 characters; keyword in H1, intro and H2; 7 FAQs; course page linked twice; prev (unit 15) and next (unit 17) links match the slug list.
- Expert fixes: refactor 2 counted Apply to each plus Append as 2 actions per item, contradicting the article's own counting rule (loop once plus inner actions per iteration); corrected to 201 vs 2 actions and about 26,000 vs 260 credits. "Second-to-last row" pointed at the wrong table row; now names the Dataverse trigger row. Other credit math rechecked and correct.
- Word count (`wc -w`, H1 to end of conclusion): 4409.
