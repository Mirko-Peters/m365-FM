---
title: "Power Automate Retry Policy: Defaults, Settings and Pitfalls"
summary: "The default Power Automate retry policy allows up to 2 or 12 retries, depending on your plan. See how to change it, pick a type and avoid duplicates."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [power-automate, retry-pattern, throttling, idempotency, cloud-flows, technical-debt]
video: XRwAhHmWTO4
video_title: "Stop Being a Gatekeeper   The Death of the Admin"
video_date: 2026-12-05
keypoints:
  - "A Power Automate retry policy is a per-action setting that repeats a request after a temporary failure."
  - "Flows with the Low performance profile, which includes Microsoft 365 plans, get up to two retries by default."
  - "Microsoft's limits page lists up to 12 default retries for the Medium and High performance profiles."
  - "A custom retry policy allows at most 90 attempts, with a delay between 5 seconds and 1 day."
  - "Every retry counts as an action run toward the flow's Power Platform request limits."
  - "A 504 from the Office 365 Outlook connector doesn't prove that the email failed, so a retry can send it twice."
faq:
  - q: "Does a retry policy fix a 400, 401 or 404 error?"
    a: "Don't count on it. The Logic Apps documentation that Microsoft links from the Power Automate limits page describes retries for 408, 429 and 5xx responses. A bad request, a failed sign-in or a missing item needs a corrected input, connection or path."
  - q: "Can I set one retry policy for a whole flow?"
    a: "No flow-wide switch is documented. Microsoft's guidance says to configure retries per action, in the settings of the action you want to protect. Start with the actions that call external services."
  - q: "Do retries use up my daily action limit?"
    a: "Yes. Microsoft counts retries and pagination requests as action runs, and failed actions count as well. During the transition period, the listed limit for the Low profile is 10,000 requests per 24 hours, so aggressive retries in a loop can use it up quickly."
  - q: "What happens when all retries fail?"
    a: "The action is marked as failed, and following actions are skipped unless their Run after setting allows them to run after a failure. Add a Catch scope that runs when the Try scope has failed or timed out, and log the error there."
  - q: "Does Power Automate respect the Retry-After header?"
    a: "The Microsoft pages used for this article don't say how the retry policy treats that header. If a service sends it, compare the actual waiting times in a test run with the value in the header before you rely on it."
---

A Power Automate retry policy tells a cloud flow action how many times to repeat a request after a temporary failure, and how long to wait in between. By default, you get exponential retries: up to two on Microsoft 365 plans and up to 12 on premium plans. You change the policy per action, under **Settings** > **Networking**. Do that when speed matters or when a repeat could create duplicates.

## What is the default retry policy in Power Automate?

The default is an exponential interval policy, and the number of retries depends on the flow's performance profile. That profile normally comes from the plan of the flow's owner.

| Performance profile | Typical plans | Default retries | Spacing |
|---|---|---|---|
| Low | Free, Microsoft 365 plans, Power Automate Plan 1, license trials | Up to 2 | Scales by 5 minutes, about 10 minutes for the last retry |
| Medium | Power Automate Premium, Power Apps per user, Dynamics 365 Enterprise | Up to 12 | Scales by 7 seconds, about 1 hour for the last retry |
| High | Power Automate Process license | Up to 12 | Same as Medium |

Microsoft's own pages differ on one detail. The limits page lists up to 12 retries for all Medium and High flows. The designer page says eight without premium connectors and 12 with them. Connectors can differ too: the Office 365 Outlook page says requests that time out are retried up to four times.

My recommendation: if the number matters to your process, set it yourself instead of relying on the default.

There's also an ownership trap. Microsoft states that a flow reverts to the Low profile when its original owner leaves the organization. Based on the table above, a premium flow would then drop from 12 default retries to two. So [reassign orphaned Power Automate flows](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/) early.

## Which errors trigger a retry?

Retries are for temporary failures. The Azure Logic Apps documentation, which the Power Automate limits page links to for retry policies, covers requests that time out or fail with these responses:

- **408:** the request timed out.
- **429:** too many requests, which means the service is [throttling](https://www.m365.fm/entity/throttling/) you.
- **5xx:** the server failed, for example 503 or 504.

A wrong field name or an expired connection isn't temporary. Fix the cause instead.

## How do you change the retry policy of an action?

You change it on the **Settings** tab of the individual action. In the new designer:

1. Open the flow and select the action.
2. Open the **Settings** tab and go to **Networking**.
3. In **Retry Policy**, choose the default, an exponential interval, a fixed interval or none.
4. For exponential or fixed, enter the number of retries and the interval. Intervals use the ISO 8601 format: `PT10S` is ten seconds, `PT5M` is five minutes.
5. Save, then check the result on the **Code View** tab.

In the workflow definition, a custom exponential policy sits inside the action's `inputs` object:

```json
"retryPolicy": {
  "type": "exponential",
  "count": 4,
  "interval": "PT10S",
  "minimumInterval": "PT5S",
  "maximumInterval": "PT1H"
}
```

Custom policies have hard limits: at most 90 attempts, a minimum delay of five seconds and a maximum delay of one day.

Don't confuse this with **Action Timeout** under **General**. That field sets the maximum duration between retries and asynchronous responses. It doesn't extend the timeout of a single request, which is 120 seconds for outbound synchronous calls.

## Should you use an exponential interval, a fixed interval or none?

Use exponential for background flows, a short fixed interval when a person is waiting, and none when a repeat could do damage. A fixed interval waits the same time before every retry, while an exponential interval waits longer after each failure. Microsoft recommends exponential intervals for background operations. The longer gaps give the service time to recover.

| Situation | Policy I would choose | Why |
|---|---|---|
| Nightly sync, reading data from an API | Exponential, 4 to 6 retries | Nobody is waiting, and longer gaps help the service recover |
| Flow called from an app, user is waiting | Fixed, 1 or 2 retries, 5 seconds | The user needs a quick success or a clear error |
| Creating a record or a payment | None, unless you check for duplicates | A repeat can write the same data twice |
| Sending an email or a Teams message | None, or a sent marker plus a check | A repeat can notify people twice |
| Loop that often returns 429 | Exponential, plus lower concurrency | Retries alone add to the load |

The retry counts are my rules of thumb, not Microsoft values.

### How long does an exponential policy wait?

Each wait is a random value from a range that grows with every attempt. Using the formula from the Logic Apps documentation, the example above gives:

| Retry | Wait before it |
|---|---|
| 1 | 5 to 10 seconds |
| 2 | 10 to 20 seconds |
| 3 | 20 to 40 seconds |
| 4 | 40 to 80 seconds |

In the worst case, that adds 150 seconds of waiting, plus the time each request takes.

## Why can a retry policy create duplicates?

A retry creates duplicates when the first request worked but the response never arrived. The Office 365 Outlook connector page warns about exactly this: a 504 doesn't mean the action failed, so a repeated **Send an email** action can deliver the same message twice. Microsoft also warns that repeating an insert into Dataverse can leave incorrect values in the table.

The fix is [idempotency](https://www.m365.fm/entity/idempotency/): running the same step twice must have the same result as running it once. In practice:

- Store a unique business key, such as the invoice number, and look it up before you create the record.
- Update an existing row instead of always adding a new one.
- Write a "sent" date after each notification and check it before sending.
- If none of this is possible, set the policy to none and let a person decide whether to repeat the step.

## When does a Power Automate retry policy make things worse?

It makes things worse when it hides a permanent problem or adds load to a service that is already struggling. Three patterns cause most of the trouble:

- **Stacked retries.** If two layers both retry, the attempts multiply. In Microsoft's example, a count of three on two calls gives nine attempts. Retry on one layer only.
- **Retries instead of pacing.** The SharePoint connector allows 600 calls per connection per 60 seconds. A loop that exceeds this needs fewer calls or lower concurrency. See [pagination and throttling limits](https://www.m365.fm/community/u/mirko-p/blog/power-automate-pagination-and-throttling-limits-for-large-datasets/).
- **Silent recovery.** An action that succeeds on the fourth attempt every day still looks healthy at first glance. Check run durations and fix the cause.

Plan for the moment the retries run out: combine the policy with a [try-catch pattern and logging](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/), so someone learns about the final failure.

My rule of thumb: for each critical flow, list every action that calls another system and answer two questions. Can this step safely run twice? How long may it wait? The answers give you the policy for each action.

## Sources

- [Limits of automated, scheduled, and instant flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Explore the cloud flows designer (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/flows-designer)
- [Employ robust error handling (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling)
- [Handle workflow errors and exceptions in Azure Logic Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling)
- [Recommendations for handling transient faults (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults)
- [Office 365 Outlook connector (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/office365/)
- [SharePoint connector (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/sharepointonline/)
